import { createRoot } from 'react-dom/client';
import { WritingPage } from '../src/field-notes/Writing';
import '../src/field-notes/base.css';
import '../src/field-notes/field-notes.css';

createRoot(document.getElementById('root')).render(
  <WritingPage postId={new URLSearchParams(location.search).get('post')}/>
);
