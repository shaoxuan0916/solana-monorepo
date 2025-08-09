"use client";

import { getTransactionCountSchema } from "@shared/src/validations";
import React, { useState } from "react";

const GetTransactionsCountForm = () => {
  const [blockNumber, setBlockNumber] = useState<number | null>(null);
  return (
    <form
      className="flex flex-col gap-4 w-full"
      onSubmit={async (e) => {
        // 1. Validate the form data
        const validated = getTransactionCountSchema.safeParse({ blockNumber });
        if (!validated.success) {
          alert("Invalid block number");
          return;
        }
        // 2. Send the request to the API
        e.preventDefault();
        const response = await fetch("/api/solana/transactions-count", {
          method: "POST",
          body: JSON.stringify({ blockNumber }),
        });
        if (!response.ok) {
          alert(
            `Failed to fetch transactions count: ${response.status} ${response.statusText}`
          );
          return;
        }
        // 3. Handle the response
        const data: { transactionCount: number } = await response.json();
        setBlockNumber(null);
        alert(`Transactions count: ${data.transactionCount}`);
      }}
    >
      <input
        type="number"
        placeholder="Block number"
        className="w-full border-2 border-gray-300 p-2 rounded-md"
        value={blockNumber ?? ""}
        onChange={(e) => setBlockNumber(Number(e.target.value))}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white p-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        disabled={!blockNumber}
      >
        Get transactions count
      </button>
    </form>
  );
};

export default GetTransactionsCountForm;
