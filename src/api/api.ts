import { NextApiRequest, NextApiResponse } from "next";

type EnergyData = {
  paymentDate: string;
  kWhReceived: number;
};

let energyData: EnergyData[] = [];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { paymentDate, kWhReceived }: EnergyData = req.body;
    energyData.push({ paymentDate, kWhReceived });

    res.status(200).json({ message: "Energy data saved", energyData });
  } else {
    res.status(405).json({ message: "Method Not Allowed" });
  }
}
