import { IsInt, IsLatitude, IsLongitude, IsString, MinLength } from "class-validator";

export class CreatePoisDto {

    @IsString()
    @MinLength(3)
    name: string;

    @IsLatitude()
    latitude: number

    @IsLongitude()
    longtidu: number

    @IsInt()
    PoiTypeId: number

    @IsInt()
    PoiTownId: number
}
