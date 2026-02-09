import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true, collection: 'notification_relations' })
export class NotificationRelation extends Document {
  @Prop({ required: true })
  notification_id: string;
  
  @Prop({ required: true })
  user_id: number;
  
  @Prop({ required: true })
  user_name: string;

  @Prop({ default: false })
  read_status: boolean;

  @Prop()
  app_id: number;

}

export const NotificationRelationSchema = SchemaFactory.createForClass(NotificationRelation);
