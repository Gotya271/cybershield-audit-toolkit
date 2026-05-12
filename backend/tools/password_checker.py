import re


def check_password_strength(password):
    score = 0
    suggestions = []

    if len(password) >= 8:
        score += 20
    else:
        suggestions.append("Use at least 8 characters.")

    if len(password) >= 12:
        score += 10
    else:
        suggestions.append("Use 12 or more characters for better security.")

    if re.search(r"[A-Z]", password):
        score += 15
    else:
        suggestions.append("Add uppercase letters.")

    if re.search(r"[a-z]", password):
        score += 15
    else:
        suggestions.append("Add lowercase letters.")

    if re.search(r"[0-9]", password):
        score += 15
    else:
        suggestions.append("Add numbers.")

    if re.search(r"[^A-Za-z0-9]", password):
        score += 25
    else:
        suggestions.append("Add special characters like @, #, $, %.")

    if score < 40:
        strength = "Weak"
        risk = "High"
    elif score < 75:
        strength = "Medium"
        risk = "Medium"
    else:
        strength = "Strong"
        risk = "Low"

    return {
        "score": min(score, 100),
        "strength": strength,
        "risk": risk,
        "suggestions": suggestions
    }