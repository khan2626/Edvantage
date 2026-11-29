import { IsNumber, IsString, IsNotEmpty, Max, Min } from 'class-validator';

export class CreateResultDto {
    @IsString()
    @IsNotEmpty()
    studentId: string;

    @IsString()
    @IsNotEmpty()
    subjectId: string;

    @IsString()
    @IsNotEmpty()
    term: string; // e.g., "First Term"

    @IsString()
    @IsNotEmpty()
    session: string; // e.g., "2025/2026"

    @IsNumber()
    @Min(0)
    @Max(40) // Assuming CA is out of 40
    caScore: number;

    @IsNumber()
    @Min(0)
    @Max(60) // Assuming Exam is out of 60
    examScore: number;
}
