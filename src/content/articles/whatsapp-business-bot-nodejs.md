## Why WhatsApp?

With over 2 billion active users, WhatsApp is where customers already are. Building a bot on this platform meant meeting users in their preferred channel rather than forcing them into a web portal or mobile app.

## Tech Stack

The bot runs on Node.js with Express handling webhook routing. The WhatsApp Business API manages message send/receive, while MongoDB stores conversation history and order data. A Redis queue processes outgoing messages to respect WhatsApp's rate limits.

- **Webhook Architecture**: Single endpoint with intent-based routing
- **Message Queue**: Bull with Redis for reliable delivery
- **NLP**: Custom intent classifier using compromise.js for lightweight processing
- **Order Pipeline**: Multi-step conversation flow with state persistence

## Handling Scale

The system processes around 10,000 conversations daily. Scaling required careful database indexing on phone numbers and timestamps, connection pooling for MongoDB, and implementing circuit breakers for the WhatsApp API integration.

## Real-World Impact

The bot handles 80% of routine inquiries without human intervention, reducing response time from 4 hours to under 30 seconds. Human agents only receive escalated tickets for complex issues, letting them focus on high-value interactions.
