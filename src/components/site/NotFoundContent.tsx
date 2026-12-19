export function NotFoundContent() {
  return (
    <div
      data-not-found
      className="fixed inset-0 z-[200] flex min-h-screen w-full flex-col items-center justify-center bg-white px-4 text-center text-black"
      style={{
        fontFamily: 'system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      }}
    >
      <div className="flex flex-wrap items-center justify-center">
        <h1 className="m-0 mr-5 inline-block border-r border-black/30 pr-[23px] align-top text-[24px] font-medium leading-[49px]">
          404
        </h1>
        <h2 className="m-0 inline-block text-[14px] font-normal leading-[49px]">
          This page could not be found.
        </h2>
      </div>
    </div>
  );
}
