import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'

export type StudentsDocument = HydratedDocument<Student>

@Schema()
export class Student{

    @Prop({ type: Types.ObjectId, ref: 'User', required: true, unique: true })
    userId: Types.ObjectId

    @Prop({ required: true, trim: true })
    firstName: string

    @Prop({ required: true, trim: true })
    lastName: string

    @Prop({ trim: true })
    otherNames?: string

    @Prop()
    dateOfBirth?: Date

    @Prop()
    gender?: string

    admissionDate?: Date


}

export const StudentSchema = SchemaFactory.createForClass(Student)