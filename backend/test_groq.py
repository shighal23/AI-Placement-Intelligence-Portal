import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv(override=True)

api_key = os.getenv("GROQ_API_KEY")

print("\n=============================")
print("GROQ API TEST")
print("==============================")

if not api_key:
    print("❌ GROQ_API_KEY not found in .env")
    exit()

print("✅ GROQ_API_KEY found")
print("key starts with:", api_key[:8] + "*********")

try:
    client = Groq(api_key=api_key)

    models = client.models.list()

    print("\n✅ Available Groq Models:\n")

    for model in models.data:
        print(
            f"- {model.id} | "
            f"active={getattr(model, 'active', 'unknown')}"
        )

except Exception as e:
    print("\n❌ GROQ ERROR:")
    print(e)        