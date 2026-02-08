import { NextResponse } from "next/server";
import data from "../../../public/mock_data.json";


export async function GET(){
    return NextResponse.json(data)
}