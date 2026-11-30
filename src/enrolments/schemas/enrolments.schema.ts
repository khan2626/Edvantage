import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'
import { EnrolmentsStatus } from '../../common/enum/enrolments-status.enum'

export type EnrolmentsDocument = HydratedDocument<Enrolments>

@Schema({timestamps: true})
export class Enrolments{

    @Prop({ type: Types.ObjectId, ref: 'Students', required: true, unique: true })
    studentId: Types.ObjectId

    @Prop({ type: Types.ObjectId, ref: 'Classes', required: true })
    classId: Types.ObjectId

    @Prop({enum: EnrolmentsStatus, default: 'ACTIVE'})
    status: EnrolmentsStatus

    @Prop({ type: Types.ObjectId, ref: 'AcademicSession', required:true })
    academicSessionId: Types.ObjectId



}

export const EnrolmentsSchema = SchemaFactory.createForClass(Enrolments)