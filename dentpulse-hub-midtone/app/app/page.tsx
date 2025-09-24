import dynamic from "next/dynamic"; const Dashboard = dynamic(()=>import("@/components/pms/Dashboard"),{ssr:false}); export default function PMS(){ return <Dashboard/> };
