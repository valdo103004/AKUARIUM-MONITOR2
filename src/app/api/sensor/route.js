let latestData = {
  ph: 7.0,
  temp: 28,
};

export async function GET() {
  return Response.json(latestData);
}

export async function POST(req) {
  try {
    const body = await req.json();
    
    latestData = {
      ph: body.ph,
      temp: body.temp,
    };

    return Response.json({
      success: true,
      data: latestData,
    });
  } catch (error) {
    return Response.json({
      success: false,
      error: "Invalid data",
    }, { status: 400 });
  }
}