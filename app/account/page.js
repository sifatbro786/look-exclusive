import AccountView from "@/components/account/account-view";

export const metadata = { title: "Account", robots: { index: false, follow: false } };

export default function Account() {
  return (
    <div className="mx-auto max-w-[1520px] px-3 py-6 sm:px-8 sm:py-10 lg:px-10">
      <AccountView />
    </div>
  );
}
