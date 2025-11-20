import AddLink from './addLink';
import Header from './header';
import LinksList from './linkList';

export default function Popup() {
  return (
    <div className="w-[400px] h-[600px] bg-[#ECE9D8] flex flex-col overflow-hidden border-2 border-[#808080] shadow-[2px_2px_4px_rgba(0,0,0,0.3)]">
      <div className="shrink-0">
        <Header />
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-2 bg-[#F5F5DC]">
        <LinksList />
      </div>
      <div className="shrink-0 border-t-2 border-[#808080] bg-[#F0F0F0]">
        <AddLink />
      </div>
    </div>
  );
}
