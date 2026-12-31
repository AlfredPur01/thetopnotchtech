import {NextResponse} from "next/server";import {backendFetch,BackendError} from "@/lib/server/backend-client";
export async function POST(req:Request){const b=await req.json().catch(()=>({}));if(!b.fullName||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email||"")||!b.track||!b.message)return NextResponse.json({error:"Invalid application"},{status:400});
try{await backendFetch("/contact",{method:"POST",body:JSON.stringify({name:b.fullName,email:b.email,phone:b.phone||"",subject:`Talent pool: ${b.track} (${b.level||""})`.slice(0,255),message:`Location: ${b.location||""}\nPortfolio: ${b.portfolio||""}\n\n${b.message}`})});}catch(e){return NextResponse.json({error:"Unavailable"},{status:e instanceof BackendError?e.status:502})}
return NextResponse.json({success:true})}
