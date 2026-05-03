import express from "express";
import { setupApp } from "./setup-app";

// создание приложения
const app = express();
setupApp(app);

export { app };
export default app;

// порт приложения
const PORT = process.env.PORT || 5001;

if (require.main === module) {
  // запуск приложения
  app.listen(PORT, () => {
    const url = `http://localhost:${PORT}`;
    console.log(`Server is running on port ${PORT}`);
    console.log(url);
  });
}
