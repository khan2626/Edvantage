import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'
import { TEACHERSTATUS } from '../../common/enum/teacher-status.enum'

export type TeachertDocument = HydratedDocument<Teacher>

@Schema({timestamps: true})
export class Teacher{

    @Prop({ type: Types.ObjectId, ref: 'User', required: true, unique: true })
    userId: Types.ObjectId

    @Prop({ required: true, trim: true })
    firstName: string

    @Prop({ required: true, trim: true })
    lastName: string

    @Prop({ trim: true })
    otherNames?: string

    @Prop({ trim: true })
    qualification?: string

    @Prop({ trim: true })
    employmentDate?: Date

    @Prop({ enum: TEACHERSTATUS, trim: true, default: 'ACTIVE' })
    status: TEACHERSTATUS

}

const TeacherSchema = SchemaFactory.createForClass(Teacher)