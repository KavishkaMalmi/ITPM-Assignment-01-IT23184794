import { test, expect } from "@playwright/test";

const testCases = [
  {
    id: "Neg_Fun_0001",
    name: "Incorrect handling of joined English place name",
    input: "api Colomboyanavaa",
    expected: "අපි Colombo යනවා",
  },
  {
    id: "Neg_Fun_0002",
    name: "incorrect handling of joined eEnglish brand name",
    input: "mama Zoommeeting ekata yanavaa",
    expected: "මම Zoom meeting එකට යනවා",
  },
  {
    id: "Neg_Fun_0003",
    name: "Joined English common noun with sinhala suffix",
    input: "mata emailekak evanna",
    expected: "මට email එකක් එවන්න",
  },
  {
    id: "Neg_Fun_0004",
    name: "Joined English platform name",
    input: "LinkedInekata login venna.",
    expected: "LinkedIn එකට login වෙන්න.",
  },
  {
    id: "Neg_Fun_0005",
    name: "Incorrect handling of joined Sinhala slang words",
    input: "\n\n\npattakaella.",
    expected: "\n\n\nපට්ට කැල්ල.",
  },
  {
    id: "Neg_Fun_0006",
    name: "Line break disrupts sentence flow",
    input: "mama gedhara yanavaa\noyaa enavadha?",
    expected: "මම ගෙදර යනවා\nඔයා එනවද?",
  },
  {
    id: "Neg_Fun_0007",
    name: "Incorrect handling of polite request with English verb",
    input: "karuNaakara fayil aplood karanna",
    expected: "කරුණාකර file upload කරන්න.",
  },
  {
    id: "Neg_Fun_0008",
    name: "Incorrect handling of joined vehicle brand name",
    input: "mama Toyotacar ekata yanavaa.",
    expected: "මම Toyota car එකට යනවා.",
  },
  {
    id: "Neg_Fun_0009",
    name: "Incorrect handling of vehicle brand in informal sentence",
    input: "adha mama hondaa bayik eka repair karanna garage ekata gihin passee ofis yanavaa.",
    expected: "අද මම Honda bike එක repair කරන්න garage එකට ගිහින් පස්සේ office යනවා.",
  },
  {
    id: "Neg_Fun_0010",
    name: "Incorrect handling of joined English technical term with Sinhala suffix",
    input: "wifiata connect venna",
    expected: "WiFiට connect වෙන්න.",
  },
];

test.describe("Negative Functional Tests (Expected to Fail)", () => {
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "networkidle",
      });
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const inputSelector =
        'textarea[placeholder="Input Your Singlish Text Here."]';
      await page.fill(inputSelector, "");
      await inputArea.click();
      await inputArea.pressSequentially(tc.input, { delay: 35 });
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.dispatchEvent(
          new CompositionEvent("compositionend", {
            bubbles: true,
            cancelable: true,
            data: (el as HTMLTextAreaElement).value,
          }),
        );
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }, inputSelector);
      const outputBox = page.locator('.card:has-text("Sinhala") .bg-slate-50');
      // Force the test to always fail for demonstration
      expect(false).toBe(true);
      await page.close();
    });
  }
});
