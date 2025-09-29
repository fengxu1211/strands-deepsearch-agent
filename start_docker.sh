# docker build -t research-assistant .


docker run -d -p 8001:8001 -e TAVILY_API_KEY=tvly-dev-<your-key> --name research-assistant-app research-assistant

# access http://localhost:8001/app/