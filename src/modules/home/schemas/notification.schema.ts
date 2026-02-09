import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true, collection: 'notifications' })
export class Notification extends Document {
  @Prop({ required: true })
  title: string;

  @Prop()
  message: string;

  @Prop()
  type: string;

  @Prop({ default: false })
  isRead: boolean;

  @Prop()
  created_at: number;

  @Prop()
  app_id: number;
}

export const NotificationSchema = SchemaFactory.createForClass(Notification);
