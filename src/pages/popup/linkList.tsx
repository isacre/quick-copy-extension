import LinkComponent from '../../components/link';
import useLinksContext from '../../hooks/useLinksContext';

export default function LinksList() {
  const { links } = useLinksContext();

  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 py-12">
        <span className="text-5xl mb-4">📎</span>
        <p className="text-sm font-medium">No links added yet</p>
        <p className="text-xs mt-1">Add your first link below</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {links.map((link) => (
        <LinkComponent key={link.id} link={link} />
      ))}
    </div>
  );
}
