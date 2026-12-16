import { redirect } from "next/navigation";

type Props = {
  params: Promise<{ category: string }>;
};

export default async function Page({ params }: Props) {
  const { category } = await params;
  redirect(`/collections/${category}`);
}
