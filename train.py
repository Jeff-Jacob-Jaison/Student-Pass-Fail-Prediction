"""Local training script for the student pass/fail prediction model."""

from pathlib import Path
import joblib
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    f1_score,
    precision_score,
    recall_score,
)
from sklearn.model_selection import StratifiedKFold, cross_validate, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "student_exam_performance_100k.csv"
MODEL_PATH = BASE_DIR / "backend" / "student_pass_fail_model.pkl"

LEAKAGE_COLUMNS = [
    "student_id",
    "exam_score",
    "performance_grade",
    "performance_level",
    "questions_attempted",
    "questions_correct",
    "time_management_score",
]


def load_data(path: Path) -> tuple[pd.DataFrame, pd.Series]:
    """Load dataset, drop leakage columns, and separate features and target."""
    df = pd.read_csv(path)
    df_model = df.drop(columns=LEAKAGE_COLUMNS)
    X = df_model.drop(columns=["pass_status"])
    y = df_model["pass_status"].map({"Fail": 0, "Pass": 1})
    return X, y


def build_preprocessor(
    numeric_features: list[str],
    categorical_features: list[str],
    sparse_output: bool = True,
) -> ColumnTransformer:
    """Create a preprocessing ColumnTransformer for numeric and categorical features."""
    numeric_transformer = Pipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="median")),
            ("scaler", StandardScaler()),
        ]
    )
    categorical_transformer = Pipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="most_frequent")),
            (
                "encoder",
                OneHotEncoder(handle_unknown="ignore", sparse_output=sparse_output),
            ),
        ]
    )
    return ColumnTransformer(
        transformers=[
            ("numerical", numeric_transformer, numeric_features),
            ("categorical", categorical_transformer, categorical_features),
        ],
        sparse_threshold=0.3 if sparse_output else 0,
    )


def build_models(
    numeric_features: list[str], categorical_features: list[str]
) -> dict[str, Pipeline]:
    """Build candidate classification pipelines."""
    sparse_preprocessor = build_preprocessor(
        numeric_features, categorical_features, sparse_output=True
    )
    dense_preprocessor = build_preprocessor(
        numeric_features, categorical_features, sparse_output=False
    )

    return {
        "Logistic Regression": Pipeline(
            steps=[
                ("preprocessor", sparse_preprocessor),
                (
                    "classifier",
                    LogisticRegression(
                        max_iter=1000, class_weight="balanced", random_state=42
                    ),
                ),
            ]
        ),
        "Random Forest": Pipeline(
            steps=[
                ("preprocessor", sparse_preprocessor),
                (
                    "classifier",
                    RandomForestClassifier(
                        n_estimators=150,
                        max_depth=None,
                        min_samples_split=5,
                        min_samples_leaf=2,
                        class_weight="balanced_subsample",
                        random_state=42,
                        n_jobs=-1,
                    ),
                ),
            ]
        ),
        "Gradient Boosting": Pipeline(
            steps=[
                ("preprocessor", dense_preprocessor),
                (
                    "classifier",
                    HistGradientBoostingClassifier(
                        max_iter=150,
                        learning_rate=0.1,
                        max_leaf_nodes=31,
                        l2_regularization=1.0,
                        random_state=42,
                    ),
                ),
            ]
        ),
    }


def main() -> None:
    print(f"Loading dataset from {DATA_PATH}...")
    X, y = load_data(DATA_PATH)

    numeric_features = X.select_dtypes(include=["int64", "float64"]).columns.tolist()
    categorical_features = X.select_dtypes(include=["object"]).columns.tolist()

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    print(f"Train samples: {len(X_train)}, Test samples: {len(X_test)}")

    models = build_models(numeric_features, categorical_features)
    comparison = []

    for name, model in models.items():
        print(f"\nTraining {name}...")
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)

        acc = accuracy_score(y_test, y_pred)
        fail_prec = precision_score(y_test, y_pred, pos_label=0, zero_division=0)
        fail_rec = recall_score(y_test, y_pred, pos_label=0, zero_division=0)
        macro_f1 = f1_score(y_test, y_pred, average="macro", zero_division=0)

        comparison.append(
            {
                "Model": name,
                "Accuracy": acc,
                "Fail Precision": fail_prec,
                "Fail Recall": fail_rec,
                "Macro F1": macro_f1,
            }
        )
        print(f"{name} - Accuracy: {acc:.4f}, Macro F1: {macro_f1:.4f}")
        print(
            classification_report(
                y_test, y_pred, labels=[0, 1], target_names=["Fail", "Pass"]
            )
        )

    comparison_df = pd.DataFrame(comparison).sort_values(
        by="Macro F1", ascending=False
    )
    print("\nModel Comparison:")
    print(comparison_df.to_string(index=False))

    best_model_name = comparison_df.iloc[0]["Model"]
    best_model = models[best_model_name]
    print(f"\nSelected model: {best_model_name}")

    cv = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)
    cv_results = cross_validate(
        best_model,
        X_train,
        y_train,
        cv=cv,
        scoring=["accuracy", "f1_macro", "roc_auc", "balanced_accuracy"],
        n_jobs=1,
    )
    print(
        f"3-Fold CV - Accuracy: {cv_results['test_accuracy'].mean():.4f}, "
        f"Macro F1: {cv_results['test_f1_macro'].mean():.4f}, "
        f"ROC-AUC: {cv_results['test_roc_auc'].mean():.4f}, "
        f"Balanced Acc: {cv_results['test_balanced_accuracy'].mean():.4f}"
    )

    joblib.dump(best_model, MODEL_PATH)
    print(f"\nSaved model to {MODEL_PATH}")


if __name__ == "__main__":
    main()
