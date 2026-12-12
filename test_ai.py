import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY"),
    timeout=30.0,
    max_retries=0
)

response = client.responses.create(
    model="gpt-6-luna",
    instructions=(
        "你是 LexiQuest 的魔法貓同伴。"
        "個性聰明、幽默、有點毒舌。"
        "玩家是國小高年級學生。"
        "請使用繁體中文，保持友善有趣。"
    ),
    input="玩家第一次抵達城鎮，請用兩句話歡迎他。",
    max_output_tokens=300,
    store=False
)

print("AI connection successful!")
print(response.output_text)
print("Token usage:", response.usage)