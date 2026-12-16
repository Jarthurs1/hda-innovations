type EmailAddressProps = {
  address: string;
  configured: boolean;
};

export function EmailAddress({ address, configured }: EmailAddressProps) {
  if (!configured) {
    return <span>{address}</span>;
  }

  return (
    <a href={`mailto:${address}`} className="underline decoration-white/30 underline-offset-4">
      {address}
    </a>
  );
}
