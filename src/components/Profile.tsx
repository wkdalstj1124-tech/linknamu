import Image from "next/image";

type Props = { name: string; bio: string; image: string };

export default function Profile({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={176}
        height={176}
        priority
        className="h-44 w-44 rounded-full bg-zinc-200 object-cover dark:bg-zinc-800"
      />
      <h1 className="mt-6 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-200">{bio}</p>
    </header>
  );
}
