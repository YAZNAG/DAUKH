import dynamic from "next/dynamic";
import { useMemo } from "react";

// Dynamically import Jodit Editor to prevent server-side rendering issues
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  isAr?: boolean;
}

export default function RichTextEditor({ value, onChange, placeholder, isAr }: RichTextEditorProps) {
  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "",
      direction: isAr ? "rtl" : "ltr",
      height: 400,
      buttons: [
        "bold", "italic", "underline", "strikethrough", "|",
        "ul", "ol", "|",
        "outdent", "indent", "|",
        "font", "fontsize", "brush", "paragraph", "|",
        "image", "table", "link", "|",
        "align", "undo", "redo", "|",
        "hr", "eraser", "fullsize"
      ],
      buttonsMD: [
        "bold", "italic", "underline", "|",
        "font", "fontsize", "brush", "paragraph", "|",
        "ul", "ol", "|",
        "image", "table", "link", "|",
        "undo", "redo", "fullsize"
      ],
      buttonsSM: [
        "bold", "italic", "underline", "|",
        "font", "fontsize", "brush", "paragraph", "|",
        "ul", "ol", "|",
        "image", "link", "|",
        "undo", "redo"
      ],
      buttonsXS: [
        "bold", "italic", "|",
        "font", "fontsize", "brush", "paragraph", "|",
        "image", "link", "|",
        "undo", "redo"
      ],
      removeButtons: ["video", "audio", "file", "source", "print", "about", "symbol", "superscript", "subscript", "copyformat", "speechRecognize"],
      hidePoweredByJodit: true,
      safeMode: false,
      useSplitMode: true,
    }),
    [placeholder, isAr]
  );

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-300 [&_.jodit-container]:border-none [&_.jodit-wysiwyg]:text-lg [&_.jodit-wysiwyg]:leading-relaxed [&_.jodit-wysiwyg]:text-gray-900">
      <JoditEditor
        value={value}
        config={{
          ...config,
          height: 500, // Increase height to make it more visible
          style: {
            fontFamily: "inherit",
            fontSize: "1.125rem", // text-lg
          }
        } as any}
        onBlur={(newContent) => onChange(newContent)}
        onChange={(newContent) => {
          // You can handle onChange here if you want real-time updates, but onBlur is better for performance when typing
        }}
      />
    </div>
  );
}
