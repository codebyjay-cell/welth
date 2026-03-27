import React, { Suspense } from "react";
import DashboardPage from "./page";
import { BarLoader } from "react-spinners";

 const DashboardLayout = () =>{
  return (
     <div className="px-5">
            <h1 className="mb-5 text-6xl font-bold gradient-title">Dashboard</h1>
            {/* Dashboard Page */}
             <Suspense fallback={<BarLoader className="mt-4" width={"100%"}color="#933ea" />}
               > 
                <DashboardPage/>
                
             </Suspense>


   
     </div>
  );
 };

 export default DashboardLayout;