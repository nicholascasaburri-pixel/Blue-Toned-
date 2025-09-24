"use client";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from "recharts";

export default function Dashboard() {
  const [patientsToday, setPatientsToday] = useState<any[]>([]);
  const [arAging, setArAging] = useState<any[]>([]);
  const [noShowMix, setNoShowMix] = useState<any[]>([]);
  const [productionSeries, setProduction] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/reports").then(r=>r.json()).then(setProduction);
    fetch("/api/patients?day=today").then(r=>r.json()).then(setPatientsToday);
    fetch("/api/reports?kind=ar").then(r=>r.json()).then(setArAging);
    fetch("/api/reports?kind=noShow").then(r=>r.json()).then(setNoShowMix);
  }, []);

  const totalAR = arAging.reduce((s, b) => s + (b.amount||0), 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
      <Card className="rounded-2xl">
        <CardHeader className="pb-2"><CardTitle className="text-base">AR (Aging)</CardTitle></CardHeader>
        <CardContent>
          <div className="text-3xl font-semibold text-brand">${"" + totalAR.toLocaleString()}</div>
          <div className="space-y-2 mt-3">
            {arAging.map((b:any) => (
              <div key={b.bucket} className="flex items-center justify-between text-sm">
                <Badge className="rounded-full">{b.bucket}</Badge>
                <span className="font-medium">${b.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader className="pb-2"><CardTitle className="text-base">Patients Today</CardTitle></CardHeader>
        <CardContent>
          <div className="text-3xl font-semibold text-brand">{patientsToday.length}</div>
          <ul className="space-y-2 mt-3">
            {patientsToday.slice(0,3).map((p:any) => (
              <li key={p.id} className="flex items-center justify-between">
                <span className="text-sm">{p.name}</span>
                <Badge className="rounded-full">{p.status}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader className="pb-2"><CardTitle className="text-base">Production (Week)</CardTitle></CardHeader>
        <CardContent>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={productionSeries} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="value" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader className="pb-2"><CardTitle className="text-base">Collections & No-Shows</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2 items-center">
            <div>
              <div className="text-2xl font-semibold text-brand">$18,950</div>
              <p className="text-sm text-muted">MTD Collections</p>
            </div>
            <div className="h-28">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={noShowMix} dataKey="value" nameKey="name" innerRadius={28} outerRadius={45} strokeWidth={0}>
                    {noShowMix.map((_:any, i:number) => <Cell key={i} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
