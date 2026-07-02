import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";

import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const corsOrigin = process.env.CORS_ORIGIN?.split(",").map((origin) => origin.trim());

  app.setGlobalPrefix("api");
  app.enableCors({
    credentials: true,
    origin: corsOrigin?.length ? corsOrigin : true
  });
  app.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      transform: true,
      whitelist: true
    })
  );

  await app.listen(Number(process.env.API_PORT ?? 3001));
}

void bootstrap();

