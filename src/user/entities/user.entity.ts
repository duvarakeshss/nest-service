import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type UserDocument = User & Document;

@Schema()
export class User {
  @ApiProperty({
    description: 'The name of the user',
    example: 'John Doe',
  })
  @Prop({ required: true })
  name: string;

  @ApiProperty({
    description: 'The email address of the user',
    example: 'john.doe@example.com',
  })
  @Prop({ required: true, unique: true })
  email: string;

  @ApiProperty({
    description: 'The age of the user',
    example: 25,
    required: false,
  })
  @Prop()
  age?: number;

  @ApiProperty({
    description: 'The creation timestamp',
    example: '2023-09-25T10:00:00.000Z',
  })
  @Prop({ default: Date.now })
  createdAt: Date;

  @ApiProperty({
    description: 'The last update timestamp',
    example: '2023-09-25T10:00:00.000Z',
  })
  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
