export function DevBanner() {
  const url = 'https://ax-sh.github.io/';
  return (
    <div className="absolute top-0 w-full bg-green-500 opacity-70 text-center py-1.5 z-1000">
      <a
        className={"before:m-3 before:text-black before:content-['ITS_DEV']"}
        target="_blank"
        href={url}
      >
        {url}
      </a>
    </div>
  );
}
