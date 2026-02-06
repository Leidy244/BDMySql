import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';
import { enviroments } from './enviroments';
import config from './config';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath:
        enviroments[
          (process.env.NODE_ENV ?? 'dev') as keyof typeof enviroments
        ],
      load: [config],
      isGlobal: true,
      validationSchema: {
        MYSQL_DATABASE: { isRequired: true, type: 'string' },
        MYSQL_USER: { isRequired: true, type: 'string' },
        MYSQL_PASSWORD: { isRequired: true, type: 'string' },
        MYSQL_PORT: { isRequired: true, type: 'number' },
        MYSQL_HOST: { isRequired: true, type: 'string' },
      },
    }),
    DatabaseModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

