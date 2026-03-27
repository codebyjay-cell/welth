import { getUserAccounts } from "@/actions/dashboard";
import { defaultCategories } from "@/Data/categories";
import React from "react";
import  AddTransactionForm  from "../_components/transaction-form";
import { getTransaction } from "@/actions/transaction";
import { Edit } from "lucide-react";


const AddTransactionPage = async ({ searchParams}) => {
  const accounts = await getUserAccounts();

  const editId = searchParams?.edit;

  let initialData = null;
  if (editId) {
    const transaction = await getTransaction(editId);
    initialData = transaction;
  }

  return (
    <div className="max-w-3xl px-5 mx-auto">
      <div className="flex justify-center mb-8 md:justify-normal">
        <h1 className="text-5xl gradient-title ">{editId?"Edit": "Add"} Transaction</h1>
      </div>
      <AddTransactionForm
        accounts={accounts}
        categories={defaultCategories}
        editMode={!!editId}
        initialData={initialData}
      />
    </div>
  );
};

export default AddTransactionPage;