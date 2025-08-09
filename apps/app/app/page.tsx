import GetTransactionsCountForm from "@/components/forms/get-transactions-count-form";

export default async function Home() {
  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-screen h-full w-full max-w-lg m-auto p-4 text-center">
      <h1 className="text-3xl font-bold">Solana Transactions Count</h1>
      <p className="text-md text-gray-500">
        Get the number of transactions in a block.
      </p>
      <GetTransactionsCountForm />
    </div>
  );
}
