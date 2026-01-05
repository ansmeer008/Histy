src/
 ├─ app/
 │   ├─ page.tsx            // 메인 UI (Chat)
 │   ├─ layout.tsx
 │   └─ api/
 │       ├─ chat/route.ts   // RAG 질문 API
 │       └─ ingest/route.ts // Notion → DB 동기화
 ├─ components/
 │   └─ chat/
 │       ├─ ChatContainer.tsx
 │       ├─ ChatMessage.tsx
 │       └─ ChatInput.tsx
 ├─ lib/
 │   ├─ notion.ts           // Notion API
 │   ├─ rag.ts              // 검색/응답 로직
 │   └─ llm.ts              // OpenAI / LLM
 ├─ types/
 │   └─ chat.ts