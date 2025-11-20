import { useRef } from 'react';
import useLinksContext from '../../hooks/useLinksContext';
import Input from '../../components/input';
import Button from '../../components/button';

export default function AddLink() {
  const linkInputsRef = useRef<HTMLInputElement>(null);
  const urlInputsRef = useRef<HTMLInputElement>(null);
  const { addLink } = useLinksContext();

  function handleAddLink(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = linkInputsRef.current?.value;
    const url = urlInputsRef.current?.value;
    if (title?.trim() && url?.trim()) {
      addLink({ title, url });
      linkInputsRef.current!.value = '';
      urlInputsRef.current!.value = '';
      linkInputsRef.current!.focus();
    }
  }

  return (
    <form className="p-3 flex flex-col gap-2" onSubmit={handleAddLink}>
      <div className="flex flex-col gap-2">
        <Input
          autoFocus
          required
          name="title"
          type="text"
          placeholder="Title"
          ref={linkInputsRef}
        />
        <Input
          required
          name="url"
          type="text"
          placeholder="Text"
          ref={urlInputsRef}
        />
      </div>
      <Button type="submit">Add Link</Button>
    </form>
  );
}
