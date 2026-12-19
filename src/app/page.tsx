import { getAllShots } from "@/lib/shots";
import { StoryShell } from "@/components/story/story-shell";
import { Prologue } from "@/components/story/prologue";
import { Ch1Foundations } from "@/components/story/ch1-foundations";
import { Ch2FirstUsers } from "@/components/story/ch2-first-users";
import { Ch3Bodyfit } from "@/components/story/ch3-bodyfit";
import { Ch4Research } from "@/components/story/ch4-research";
import { Ch5MazaDeco } from "@/components/story/ch5-mazadeco";
import { Ch6PentaPelita } from "@/components/story/ch6-penta-pelita";
import { Epilogue } from "@/components/story/epilogue";

export default function Home() {
  const shots = getAllShots();

  return (
    <StoryShell>
      <Prologue />
      <Ch1Foundations />
      <Ch2FirstUsers pawcketShot={shots.pawcket} />
      <Ch3Bodyfit bodyfitShot={shots.bodyfit} />
      <Ch4Research />
      <Ch5MazaDeco mazadecoShot={shots.mazadeco} />
      <Ch6PentaPelita pentaShot={shots.penta} />
      <Epilogue />
    </StoryShell>
  );
}
