import os
from google import genai

def explain_metrics(metrics_dict: dict) -> str:
    # MVP mock fallback if API key is not set
    if "GEMINI_API_KEY" not in os.environ:
        return "Warning: GEMINI_API_KEY not set. Mock explanation:\n\nThe model exhibits bias because the Disparate Impact Ratio is below 0.8. This means the minority group is being selected at a significantly lower rate than the majority group. We recommend applying 'Reweighing' to the dataset before training, which assigns different weights to instances based on their class and protected attribute to ensure fairness."

    client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
    
    prompt = f"""
    You are an AI fairness expert. I have run bias detection on a dataset.
    Here are the metrics:
    - Demographic Parity Difference: {metrics_dict.get('demographic_parity_difference')}
    - Equalized Odds Difference: {metrics_dict.get('equalized_odds_difference')}
    - Disparate Impact Ratio: {metrics_dict.get('disparate_impact_ratio')}
    - Status: {metrics_dict.get('status')}

    Please explain these metrics in simple English for a non-technical stakeholder (e.g., HR manager or Loan officer).
    Provide a clear conclusion on whether the model is fair.
    Suggest 2 practical steps to mitigate this bias.
    Keep it concise, well-structured, and easy to read.
    """

    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
        )
        return response.text
    except Exception as e:
        return f"Error connecting to Gemini: {str(e)}"
