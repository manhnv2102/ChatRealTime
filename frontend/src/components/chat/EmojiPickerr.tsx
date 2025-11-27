import { useThemeStore } from "@/stores/useThemeStore";
import EmojiPicker, { Theme } from "emoji-picker-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Smile } from "lucide-react";
import { Button } from "../ui/button";

interface EmojiPickerProps {
  onChange: (value: string) => void;
}

const EmojiPickerr = ({ onChange }: EmojiPickerProps) => {
  const { isDark } = useThemeStore();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 hover:bg-primary/10 transition-smooth"
        >
          <Smile className="size-4" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="p-0 border-none shadow-none mb-18"
        side="right"
        sideOffset={40}
      >
        <EmojiPicker
          theme={isDark ? Theme.DARK : Theme.LIGHT}
          onEmojiClick={(emoji) => onChange(emoji.emoji)}
        />
      </PopoverContent>
    </Popover>
  );
};

export default EmojiPickerr;
