import React, { Suspense } from "react";
import CreateAccountDrawer from "@/components/create-account-drawer";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { getDashboardData, getUserAccounts } from "@/actions/dashboard";
import AccountCard from "./_components/account-card";
import { getCurrentBudget } from "@/actions/budget";
import BudgetProgress from "./_components/budget-progress";
import { DashboardOverview } from "./_components/transaction-overview";

async function DashboardPage() {
   const accounts = await getUserAccounts();

    const defaultAccount = accounts?.find((account) => account.isDefault);
     
  // Get budget for default account
  let budgetData = null;
  if (defaultAccount) {
    budgetData = await getCurrentBudget(defaultAccount.id);
  }


 const transactions = await getDashboardData();

  return (
    <div className="space-y-8">
      {/* Budget PROGRESS */}
      {defaultAccount && (
        <BudgetProgress
          initialBudget={budgetData?.budget}
          currentExpenses={budgetData?.currentExpenses || 0}
        />
      )}

      {/* OVERVIEW */}
       <Suspense fallback={"Loading Overview..."}>
        <DashboardOverview
          accounts={accounts}
          transactions={transactions || []}
        />

       </Suspense>




      {/* Accounts grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
         <CreateAccountDrawer>
           <Card  className="transition-shadow border-dashed cursor-pointer hover:shadow-md">
            <CardContent className="flex flex-col items-center justify-center h-full pt-5 text-muted-foreground">
               <Plus className="w-10 h-10 mb-2"></Plus>
               <p className="text-sm font-medium">Add new account</p>
            </CardContent>
           </Card>
            </CreateAccountDrawer>

          {accounts.length > 0 &&
           accounts?.map((account) => {
            return <AccountCard key={account.id} account={account}/>;
              })} 

          
         
      </div>
    </div>
  );
}

export default DashboardPage;
