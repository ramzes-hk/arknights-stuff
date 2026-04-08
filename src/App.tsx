import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import _character_table from "../src/character_table.json";
import { useEffect, useState } from "react";

interface Story {
  storyText: string;
}

interface StoryTextAudio {
  stories: Story[] | null;
  storyTitle: string | null;
}

interface CharacterHandbook {
  charID: string;
  infoName: string | null;
  storyTextAudio: StoryTextAudio[];
}

interface HandbookInfoTable {
  handbookDict: Record<string, CharacterHandbook>;
}

interface Power {
  nationId: string | null;
  groupId: string | null;
  teamId: string | null;
}

interface Character {
  name: string;
  appellation: string | null;
  mainPower: Power | null;
  subPower: Power[] | null;
  profession: string;
  subProfessionId: string;
}

type CharacterTable = Record<string, Character>;

function App() {
  const [characters, setCharacters] = useState<CharacterTable | null>(null);
  const [handbookInfo, setHandbookInfo] = useState<HandbookInfoTable | null>(
    null,
  );
  useEffect(() => {
    const load = async () => {
      const [char, handbook] = await Promise.all([
        fetch("/character_table.json").then((res) => res.json()),
        fetch("handbook_info_table.json").then((res) => res.json()),
      ]);
      setCharacters(char);
      setHandbookInfo(handbook);
    };
    load().catch(console.error);
  }, []);
  if (!characters || !handbookInfo) return <div>Loading...</div>;
  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Key</TableHead>
            <TableHead>Main Power</TableHead>
            <TableHead>Hidden Power</TableHead>
            <TableHead>Profession</TableHead>
            <TableHead>Sub Profession</TableHead>
            <TableHead>Height</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Object.entries(characters)
            .filter(([key, _]) => key.includes("char"))
            .map(([key, char]) => (
              <TableRow key={key}>
                <TableCell className="font-medium">
                  {char.appellation}
                </TableCell>
                <TableCell className="font-medium">{key}</TableCell>
                <TableCell>
                  {char.mainPower
                    ? Object.values(char.mainPower)
                        .filter((p) => p)
                        .map((p) => p)
                        .join(", ")
                    : "N/A"}
                </TableCell>
                <TableCell>
                  {char.subPower
                    ? char.subPower.map((sub) =>
                        Object.values(sub)
                          .filter((p) => p)
                          .map((p) => p)
                          .join(", "),
                      )
                    : "N/A"}
                </TableCell>
                <TableCell>{char.profession}</TableCell>
                <TableCell>{char.subProfessionId}</TableCell>
                <TableCell>
                  {handbookInfo.handbookDict[
                    key
                  ]?.storyTextAudio[0]?.stories?.[0]?.storyText?.match(
                    /(?:身高|高度)】(\d+(?:\.\d+)?)\s*cm/,
                  )?.[1] ?? "N/A"}
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default App;
