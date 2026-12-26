export function Meta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = `https://simira.partial.cc${path}`;
  return (
    <>
      <title>{title}</title>
      <meta content={description} name="description" />
      <link href={url} rel="canonical" />
      <meta content={title} property="og:title" />
      <meta content={url} property="og:url" />
      <meta content={description} property="og:description" />
    </>
  );
}
