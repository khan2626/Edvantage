
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose'
import { UserRole } from '../../common/enum/user-role.enum';

export type UserDocument = HydratedDocument<User>


@Schema({timestamps: true})
export class User{

    @Prop({ required: true, trim: true })
    firstName: string

    @Prop({ required: true, trim: true })
    lastName: string

    @Prop({ trim: true })
    otherNames?: string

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