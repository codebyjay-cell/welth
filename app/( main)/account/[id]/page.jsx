import { getAccountWithTransactions } from "@/actions/accounts";
import { notFound } from "next/navigation";
import React, { Suspense } from "react";
import TransactionTable from "../_components/transaction-table";
import { BarLoader } from "react-spinners";
import AccountChart from "../_components/account-chart";

const AccountPage = async ({params}) => {
    const accountData = await getAccountWithTransactions(params.id);

    if(!accountData){
        notFound();
    }

    const {transactions, ...account} = accountData;
    return (
        <div className="px-5 space-y-8 ">
            <div className="flex items-end justify-between gap-4">
            <div>
                <h1 className="text-5xl font-bold capitalize sm:text-6xl gradient-title">
                    {account.name}
                    </h1>
                <p className="text-muted-foreground">
                    {account.type.charAt(0) + account.type.slice(1).toLowerCase()}Account
                    </p>
            </div>

            <div className="pb-2 tex-right">
                <div className="font-bold text-x1 sm:text-2xl">
                    ${parseFloat(account.balance).toFixed(2)}
                    </div>
                <p className="text-sm text-muted-foreground">
                    {account._count.transactions} Transactions
                     </p>
            </div>
            </div>

            {/* chart section*/}
              <Suspense
              fallback={<BarLoader className="mt-4" width={"100%"} color="#9333ea"/>}
            >
              <AccountChart transactions={transactions}/>
            </Suspense>

            {/*transaction table*/}
            <Suspense
              fallback={<BarLoader className="mt-4" width={"100%"} color="#9333ea"/>}
            >
             <TransactionTable  transactions={transactions}/>
            </Suspense>

        </div>
    );
  
};

export default AccountPage;