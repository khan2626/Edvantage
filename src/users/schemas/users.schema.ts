
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose'
import { UserRole } from '../../common/enum/user-role.enum';

export type UserDocument = HydratedDocument<User>


@Schema({timestamps: true})
export class User{

    @Prop({unique: true, sparse: true, lowercase: true, trim: true})
    email?: string

    @Prop({ unique: true, sparse: true, trim: true })
    admissionNumber?: string

    @Prop({ required:true })
    password: string

    @Prop({enum: UserRole, required: true })
    role: UserRole

    @Prop()
    passwordChangedAt?: Date;

}

export const UserSchema = SchemaFactory.createForClass(User)