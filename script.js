"use strict";

/* =========================================================
   1. 요소 가져오기
========================================================= */

const recordBody = document.getElementById("recordBody");

const addRowBtn = document.getElementById("addRowBtn");
const saveFileBtn = document.getElementById("saveFileBtn");
const loadFileInput = document.getElementById("loadFileInput");

const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");

const playerCount = document.getElementById("playerCount");
const saveStatus = document.getElementById("saveStatus");
const lastSavedText = document.getElementById("lastSavedText");

/* =========================================================
   2. 기본 설정
========================================================= */

const STORAGE_KEY = "kboBaseballRecords";

let sortState = {
  key: null,
  direction: "desc"
};

let saveTimer = null;

/* =========================================================
   3. 숫자 입력 지표
========================================================= */

const numericFields = [
  "games",
  "pa",
  "ab",
  "single",
  "double",
  "triple",
  "homerun",
  "walk",
  "hbp",
  "sf",
  "run",
  "rbi"
];

/* =========================================================
   4. 초기 선수 명단
========================================================= */

const initialPlayers = [
  /* 삼성 라이온즈 */

  {
    player: "김지찬",
    team: "삼성 라이온즈"
  },
  {
    player: "김성윤",
    team: "삼성 라이온즈"
  },
  {
    player: "구자욱",
    team: "삼성 라이온즈"
  },
  {
    player: "디아즈",
    team: "삼성 라이온즈"
  },
  {
    player: "최형우",
    team: "삼성 라이온즈"
  },
  {
    player: "김영웅",
    team: "삼성 라이온즈"
  },
  {
    player: "이재현",
    team: "삼성 라이온즈"
  },
  {
    player: "강민호",
    team: "삼성 라이온즈"
  },
  {
    player: "류지혁",
    team: "삼성 라이온즈"
  },

  /* LG 트윈스 */

  {
    player: "홍창기",
    team: "LG 트윈스"
  },
  {
    player: "신민재",
    team: "LG 트윈스"
  },
  {
    player: "오스틴",
    team: "LG 트윈스"
  },
  {
    player: "문보경",
    team: "LG 트윈스"
  },
  {
    player: "오지환",
    team: "LG 트윈스"
  },
  {
    player: "박동원",
    team: "LG 트윈스"
  },
  {
    player: "문성주",
    team: "LG 트윈스"
  },
  {
    player: "구본혁",
    team: "LG 트윈스"
  },
  {
    player: "박해민",
    team: "LG 트윈스"
  },

  /* KT 위즈 */

  {
    player: "최원준",
    team: "KT 위즈"
  },
  {
    player: "김현수",
    team: "KT 위즈"
  },
  {
    player: "안현민",
    team: "KT 위즈"
  },
  {
    player: "샘 힐리어드",
    team: "KT 위즈"
  },
  {
    player: "김민혁",
    team: "KT 위즈"
  },
  {
    player: "허경민",
    team: "KT 위즈"
  },
  {
    player: "오윤석",
    team: "KT 위즈"
  },
  {
    player: "한승택",
    team: "KT 위즈"
  },
  {
    player: "권동진",
    team: "KT 위즈"
  },

  /* KIA 타이거즈 */

  {
    player: "김호령",
    team: "KIA 타이거즈"
  },
  {
    player: "데일",
    team: "KIA 타이거즈"
  },
  {
    player: "김선빈",
    team: "KIA 타이거즈"
  },
  {
    player: "김도영",
    team: "KIA 타이거즈"
  },
  {
    player: "카스트로",
    team: "KIA 타이거즈"
  },
  {
    player: "나성범",
    team: "KIA 타이거즈"
  },
  {
    player: "한준수",
    team: "KIA 타이거즈"
  },
  {
    player: "윤도현",
    team: "KIA 타이거즈"
  },
  {
    player: "오선우",
    team: "KIA 타이거즈"
  },

  /* 두산 베어스 */

  {
    player: "김민석",
    team: "두산 베어스"
  },
  {
    player: "정수빈",
    team: "두산 베어스"
  },
  {
    player: "박준순",
    team: "두산 베어스"
  },
  {
    player: "양의지",
    team: "두산 베어스"
  },
  {
    player: "안재석",
    team: "두산 베어스"
  },
  {
    player: "박찬호",
    team: "두산 베어스"
  },
  {
    player: "김인태",
    team: "두산 베어스"
  },
  {
    player: "류승민",
    team: "두산 베어스"
  },
  {
    player: "강승호",
    team: "두산 베어스"
  },

  /* 한화 이글스 */

  {
    player: "이진영",
    team: "한화 이글스"
  },
  {
    player: "페라자",
    team: "한화 이글스"
  },
  {
    player: "문현빈",
    team: "한화 이글스"
  },
  {
    player: "강백호",
    team: "한화 이글스"
  },
  {
    player: "노시환",
    team: "한화 이글스"
  },
  {
    player: "채은성",
    team: "한화 이글스"
  },
  {
    player: "허인서",
    team: "한화 이글스"
  },
  {
    player: "이도윤",
    team: "한화 이글스"
  },
  {
    player: "심우준",
    team: "한화 이글스"
  },

  /* NC 다이노스 */

  {
    player: "김주원",
    team: "NC 다이노스"
  },
  {
    player: "이우성",
    team: "NC 다이노스"
  },
  {
    player: "박민우",
    team: "NC 다이노스"
  },
  {
    player: "박건우",
    team: "NC 다이노스"
  },
  {
    player: "권희동",
    team: "NC 다이노스"
  },
  {
    player: "맷 데이비슨",
    team: "NC 다이노스"
  },
  {
    player: "김휘집",
    team: "NC 다이노스"
  },
  {
    player: "오장한",
    team: "NC 다이노스"
  },
  {
    player: "김형준",
    team: "NC 다이노스"
  },

  /* 롯데 자이언츠 */

  {
    player: "황성빈",
    team: "롯데 자이언츠"
  },
  {
    player: "고승민",
    team: "롯데 자이언츠"
  },
  {
    player: "레이예스",
    team: "롯데 자이언츠"
  },
  {
    player: "전준우",
    team: "롯데 자이언츠"
  },
  {
    player: "윤동희",
    team: "롯데 자이언츠"
  },
  {
    player: "나승엽",
    team: "롯데 자이언츠"
  },
  {
    player: "전민재",
    team: "롯데 자이언츠"
  },
  {
    player: "유강남",
    team: "롯데 자이언츠"
  },
  {
    player: "손호영",
    team: "롯데 자이언츠"
  },

  /* SSG 랜더스 */

  {
    player: "박성한",
    team: "SSG 랜더스"
  },
  {
    player: "정준재",
    team: "SSG 랜더스"
  },
  {
    player: "최정",
    team: "SSG 랜더스"
  },
  {
    player: "김재환",
    team: "SSG 랜더스"
  },
  {
    player: "전의산",
    team: "SSG 랜더스"
  },
  {
    player: "최지훈",
    team: "SSG 랜더스"
  },
  {
    player: "고명준",
    team: "SSG 랜더스"
  },
  {
    player: "조형우",
    team: "SSG 랜더스"
  },
  {
    player: "김성욱",
    team: "SSG 랜더스"
  },

  /* 키움 히어로즈 */

  {
    player: "서건창",
    team: "키움 히어로즈"
  },
  {
    player: "안치홍",
    team: "키움 히어로즈"
  },
  {
    player: "데이비슨",
    team: "키움 히어로즈"
  },
  {
    player: "히우라",
    team: "키움 히어로즈"
  },
  {
    player: "박찬혁",
    team: "키움 히어로즈"
  },
  {
    player: "추재현",
    team: "키움 히어로즈"
  },
  {
    player: "김건희",
    team: "키움 히어로즈"
  },
  {
    player: "권혁빈",
    team: "키움 히어로즈"
  },
  {
    player: "여동욱",
    team: "키움 히어로즈"
  }
];

/* =========================================================
   5. 기본 선수 데이터 생성
========================================================= */

function createEmptyPlayer(player = "", team = "") {
  const data = {
    player,
    team
  };

  numericFields.forEach(field => {
    data[field] = 0;
  });

  return data;
}

/* =========================================================
   6. 숫자 입력 셀 생성
========================================================= */

function createNumberCell(field, value = 0) {
  const safeValue = normalizeNumber(value);

  return `
    <td class="number ${field}">
      <span
        class="cell-value"
        contenteditable="true"
        spellcheck="false"
        inputmode="decimal"
        data-field="${field}"
      >${safeValue}</span>

      <span class="stepper">
        <button
          type="button"
          class="step-up"
          aria-label="${field} 1 증가"
          tabindex="-1"
        >▲</button>

        <button
          type="button"
          class="step-down"
          aria-label="${field} 1 감소"
          tabindex="-1"
        >▼</button>
      </span>
    </td>
  `;
}

/* =========================================================
   7. 선수 행 생성
========================================================= */

function addRow(data = createEmptyPlayer()) {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td class="number rank">0</td>

    <td
      class="player"
      contenteditable="true"
      spellcheck="false"
    >${escapeHTML(data.player ?? "")}</td>

    <td
      class="team"
      contenteditable="true"
      spellcheck="false"
    >${escapeHTML(data.team ?? "")}</td>

    ${createNumberCell("games", data.games)}
    ${createNumberCell("pa", data.pa)}
    ${createNumberCell("ab", data.ab)}

    <td class="number auto hits">0</td>

    ${createNumberCell("single", data.single)}
    ${createNumberCell("double", data.double)}
    ${createNumberCell("triple", data.triple)}
    ${createNumberCell("homerun", data.homerun)}

    ${createNumberCell("walk", data.walk)}
    ${createNumberCell("hbp", data.hbp)}
    ${createNumberCell("sf", data.sf)}

    <td class="number auto avg">.000</td>

    ${createNumberCell("run", data.run)}
    ${createNumberCell("rbi", data.rbi)}

    <td class="number auto obp">.000</td>
    <td class="number auto slg">.000</td>
    <td class="number auto ops">.000</td>

    <td>
      <button
        type="button"
        class="delete-btn"
        aria-label="선수 삭제"
      >
        삭제
      </button>
    </td>
  `;

  recordBody.appendChild(row);

  calculateRow(row);

  return row;
}

/* =========================================================
   8. 한 행 자동 계산
========================================================= */

function calculateRow(row) {
  if (!row) return;

  const single = getNumber(row, ".single");
  const double = getNumber(row, ".double");
  const triple = getNumber(row, ".triple");
  const homerun = getNumber(row, ".homerun");

  const atBats = getNumber(row, ".ab");
  const walks = getNumber(row, ".walk");
  const hitByPitch = getNumber(row, ".hbp");
  const sacrificeFlies = getNumber(row, ".sf");

  /* 안타 = 1루타 + 2루타 + 3루타 + 홈런 */

  const hits =
    single +
    double +
    triple +
    homerun;

  /* 총루타 */

  const totalBases =
    single +
    double * 2 +
    triple * 3 +
    homerun * 4;

  /* 타율 */

  const battingAverage =
    atBats > 0
      ? hits / atBats
      : 0;

  /* 출루율 */

  const obpDenominator =
    atBats +
    walks +
    hitByPitch +
    sacrificeFlies;

  const onBasePercentage =
    obpDenominator > 0
      ? (
          hits +
          walks +
          hitByPitch
        ) / obpDenominator
      : 0;

  /* 장타율 */

  const sluggingPercentage =
    atBats > 0
      ? totalBases / atBats
      : 0;

  /* OPS */

  const ops =
    onBasePercentage +
    sluggingPercentage;

  setCellText(row, ".hits", hits);
  setCellText(row, ".avg", formatRate(battingAverage));
  setCellText(row, ".obp", formatRate(onBasePercentage));
  setCellText(row, ".slg", formatRate(sluggingPercentage));
  setCellText(row, ".ops", formatRate(ops));
}

/* =========================================================
   9. 모든 행 자동 계산
========================================================= */

function calculateAllRows() {
  const rows = recordBody.querySelectorAll("tr");

  rows.forEach(row => {
    if (!row.classList.contains("empty-row")) {
      calculateRow(row);
    }
  });
}

/* =========================================================
   10. ▲ ▼ 버튼으로 값 변경
========================================================= */

function changeCellValue(button, amount) {
  const cell = button.closest("td");
  const row = button.closest("tr");

  if (!cell || !row) return;

  const valueElement =
    cell.querySelector(".cell-value");

  if (!valueElement) return;

  let currentValue =
    Number(valueElement.textContent);

  if (!Number.isFinite(currentValue)) {
    currentValue = 0;
  }

  let nextValue =
    currentValue + amount;

  if (nextValue < 0) {
    nextValue = 0;
  }

  valueElement.textContent =
    formatInputNumber(nextValue);

  calculateRow(row);

  requestSave();
}

/* =========================================================
   11. 순위 다시 지정
========================================================= */

function updateRanks() {
  const rows = Array.from(
    recordBody.querySelectorAll("tr")
  ).filter(row => {
    return !row.classList.contains("empty-row");
  });

  rows.forEach((row, index) => {
    const rankCell =
      row.querySelector(".rank");

    if (rankCell) {
      rankCell.textContent =
        String(index + 1);
    }
  });
}

/* =========================================================
   12. 선수 수 표시
========================================================= */

function updatePlayerCount() {
  const visibleRows = Array.from(
    recordBody.querySelectorAll("tr")
  ).filter(row => {
    return (
      !row.classList.contains("search-hidden") &&
      !row.classList.contains("empty-row")
    );
  });

  if (playerCount) {
    playerCount.textContent =
      String(visibleRows.length);
  }
}

/* =========================================================
   13. 표 비어 있음 처리
========================================================= */

function updateEmptyState() {
  const playerRows = Array.from(
    recordBody.querySelectorAll("tr")
  ).filter(row => {
    return !row.classList.contains("empty-row");
  });

  const oldEmptyRow =
    recordBody.querySelector(".empty-row");

  if (playerRows.length === 0) {
    if (!oldEmptyRow) {
      const emptyRow =
        document.createElement("tr");

      emptyRow.className = "empty-row";

      emptyRow.innerHTML = `
        <td colspan="21">
          등록된 선수가 없습니다.
          상단의 선수 추가 버튼을 눌러주세요.
        </td>
      `;

      recordBody.appendChild(emptyRow);
    }
  } else if (oldEmptyRow) {
    oldEmptyRow.remove();
  }

  updatePlayerCount();
}

/* =========================================================
   14. 숫자 입력 정리
========================================================= */

function sanitizeEditableNumber(element) {
  if (!element) return;

  const cleaned =
    cleanNumberText(element.textContent);

  element.textContent =
    cleaned === ""
      ? "0"
      : cleaned;

  moveCursorToEnd(element);
}

/* =========================================================
   15. 직접 입력 이벤트
========================================================= */

recordBody.addEventListener("input", event => {
  const target = event.target;
  const row = target.closest("tr");

  if (!row) return;

  if (target.classList.contains("cell-value")) {
    sanitizeEditableNumber(target);
  }

  if (
    target.classList.contains("player") ||
    target.classList.contains("team")
  ) {
    target.textContent =
      cleanText(target.textContent);

    moveCursorToEnd(target);
  }

  calculateRow(row);

  requestSave();
});

/* =========================================================
   16. 표 내부 클릭 이벤트
========================================================= */

recordBody.addEventListener("click", event => {
  const target = event.target;

  if (target.classList.contains("step-up")) {
    changeCellValue(target, 1);
    return;
  }

  if (target.classList.contains("step-down")) {
    changeCellValue(target, -1);
    return;
  }

  if (target.classList.contains("delete-btn")) {
    const row = target.closest("tr");

    if (!row) return;

    row.classList.add("removing");

    window.setTimeout(() => {
      row.remove();

      updateRanks();
      updateEmptyState();
      requestSave();
    }, 220);
  }
});

/* =========================================================
   17. 포커스 셀 보정
========================================================= */

recordBody.addEventListener("focusin", event => {
  const valueElement =
    event.target.closest(".cell-value");

  if (!valueElement) return;

  const cell =
    valueElement.closest("td");

  if (cell) {
    cell.classList.add("focused-cell");
  }
});

recordBody.addEventListener("focusout", event => {
  const valueElement =
    event.target.closest(".cell-value");

  if (!valueElement) return;

  const cell =
    valueElement.closest("td");

  if (cell) {
    cell.classList.remove("focused-cell");
  }
});

/* =========================================================
   18. 정렬 가능한 헤더 설정
========================================================= */

const sortableHeaders =
  document.querySelectorAll(
    ".record-table thead th.sortable"
  );

sortableHeaders.forEach(header => {
  header.setAttribute("tabindex", "0");

  header.addEventListener("click", () => {
    const key = header.dataset.sort;

    if (!key) return;

    sortByField(key, header);
  });

  header.addEventListener("keydown", event => {
    if (
      event.key !== "Enter" &&
      event.key !== " "
    ) {
      return;
    }

    event.preventDefault();

    const key = header.dataset.sort;

    if (!key) return;

    sortByField(key, header);
  });
});

/* =========================================================
   19. 지표별 정렬
========================================================= */

function sortByField(key, activeHeader) {
  const rows = Array.from(
    recordBody.querySelectorAll("tr")
  ).filter(row => {
    return !row.classList.contains("empty-row");
  });

  const nextDirection =
    sortState.key === key &&
    sortState.direction === "desc"
      ? "asc"
      : "desc";

  sortState = {
    key,
    direction: nextDirection
  };

  rows.sort((rowA, rowB) => {
    const valueA =
      getSortableValue(rowA, key);

    const valueB =
      getSortableValue(rowB, key);

    if (valueA === valueB) {
      const playerA =
        rowA
          .querySelector(".player")
          ?.textContent
          .trim() || "";

      const playerB =
        rowB
          .querySelector(".player")
          ?.textContent
          .trim() || "";

      return playerA.localeCompare(
        playerB,
        "ko"
      );
    }

    return nextDirection === "desc"
      ? valueB - valueA
      : valueA - valueB;
  });

  rows.forEach(row => {
    recordBody.appendChild(row);
  });

  updateSortHeaders(activeHeader);
  updateSortedCells(key);
  updateRanks();
  updateEmptyState();
  requestSave();
}

/* =========================================================
   20. 정렬 값 가져오기
========================================================= */

function getSortableValue(row, key) {
  const cell =
    row.querySelector(`.${key}`);

  if (!cell) return 0;

  const editableValue =
    cell.querySelector(".cell-value");

  const rawText =
    editableValue
      ? editableValue.textContent
      : cell.textContent;

  const value =
    Number(rawText);

  return Number.isFinite(value)
    ? value
    : 0;
}

/* =========================================================
   21. 정렬 헤더 표시
========================================================= */

function updateSortHeaders(activeHeader) {
  sortableHeaders.forEach(header => {
    header.classList.remove("sort-active");
    header.removeAttribute("data-direction");
  });

  activeHeader.classList.add("sort-active");

  activeHeader.setAttribute(
    "data-direction",
    sortState.direction
  );
}

/* =========================================================
   22. 정렬 중인 열 강조
========================================================= */

function updateSortedCells(key) {
  document
    .querySelectorAll(".record-table td")
    .forEach(cell => {
      cell.classList.remove("sorted-cell");
    });

  recordBody
    .querySelectorAll(`td.${key}`)
    .forEach(cell => {
      cell.classList.add("sorted-cell");
    });
}

/* =========================================================
   23. 검색
========================================================= */

function applySearch() {
  const keyword =
    searchInput
      ? searchInput.value
          .trim()
          .toLowerCase()
      : "";

  const rows = Array.from(
    recordBody.querySelectorAll("tr")
  ).filter(row => {
    return !row.classList.contains("empty-row");
  });

  rows.forEach(row => {
    const playerName =
      row
        .querySelector(".player")
        ?.textContent
        .trim()
        .toLowerCase() || "";

    const teamName =
      row
        .querySelector(".team")
        ?.textContent
        .trim()
        .toLowerCase() || "";

    const combinedText =
      `${playerName} ${teamName}`;

    const shouldHide =
      keyword !== "" &&
      !combinedText.includes(keyword);

    row.classList.toggle(
      "search-hidden",
      shouldHide
    );
  });

  updatePlayerCount();
}

if (searchInput) {
  searchInput.addEventListener(
    "input",
    applySearch
  );
}

if (clearSearchBtn) {
  clearSearchBtn.addEventListener(
    "click",
    () => {
      if (!searchInput) return;

      searchInput.value = "";

      applySearch();

      searchInput.focus();
    }
  );
}

/* =========================================================
   24. 선수 추가
========================================================= */

if (addRowBtn) {
  addRowBtn.addEventListener("click", () => {
    const newRow =
      addRow(createEmptyPlayer());

    newRow.classList.add("new-row");

    window.setTimeout(() => {
      newRow.classList.remove("new-row");
    }, 700);

    updateRanks();
    updateEmptyState();
    requestSave();

    const playerCell =
      newRow.querySelector(".player");

    if (playerCell) {
      playerCell.focus();
    }

    newRow.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });
}

/* =========================================================
   25. 표 데이터 수집
========================================================= */

function collectData() {
  const rows = Array.from(
    recordBody.querySelectorAll("tr")
  ).filter(row => {
    return !row.classList.contains("empty-row");
  });

  return rows.map(row => {
    const data = {
      player:
        row
          .querySelector(".player")
          ?.textContent
          .trim() || "",

      team:
        row
          .querySelector(".team")
          ?.textContent
          .trim() || ""
    };

    numericFields.forEach(field => {
      data[field] =
        getRawValue(row, `.${field}`);
    });

    return data;
  });
}

/* =========================================================
   26. 한 숫자칸 원본값 가져오기
========================================================= */

function getRawValue(row, selector) {
  const cell =
    row.querySelector(selector);

  if (!cell) return "0";

  const valueElement =
    cell.querySelector(".cell-value");

  const rawText =
    valueElement
      ? valueElement.textContent
      : cell.textContent;

  const cleaned =
    cleanNumberText(rawText);

  return cleaned === ""
    ? "0"
    : cleaned;
}

/* =========================================================
   27. 자동 저장 요청
========================================================= */

function requestSave() {
  setSaveStatus("saving");

  if (saveTimer) {
    window.clearTimeout(saveTimer);
  }

  saveTimer = window.setTimeout(() => {
    saveData();
  }, 350);
}

/* =========================================================
   28. localStorage 저장
========================================================= */

function saveData() {
  try {
    const data =
      collectData();

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    );

    const now =
      new Date();

    if (lastSavedText) {
      lastSavedText.textContent =
        `마지막 저장: ${
          now.toLocaleTimeString(
            "ko-KR",
            {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit"
            }
          )
        }`;
    }

    setSaveStatus("saved");
  } catch (error) {
    console.error(
      "자동 저장 실패:",
      error
    );

    setSaveStatus("error");
  }
}

/* =========================================================
   29. 저장 상태 표시
========================================================= */

function setSaveStatus(status) {
  if (!saveStatus) return;

  saveStatus.classList.remove(
    "saving",
    "saved",
    "error"
  );

  if (status === "saving") {
    saveStatus.classList.add("saving");
    saveStatus.textContent =
      "저장 중...";
    return;
  }

  if (status === "saved") {
    saveStatus.classList.add("saved");
    saveStatus.textContent =
      "자동 저장 완료";
    return;
  }

  if (status === "error") {
    saveStatus.classList.add("error");
    saveStatus.textContent =
      "저장 실패";
    return;
  }

  saveStatus.textContent =
    "저장 준비";
}

/* =========================================================
   30. 저장 데이터 불러오기
========================================================= */

function loadSavedData() {
  const saved =
    localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return false;
  }

  try {
    const parsed =
      JSON.parse(saved);

    if (
      !Array.isArray(parsed) ||
      parsed.length === 0
    ) {
      return false;
    }

    recordBody.innerHTML = "";

    parsed.forEach(item => {
      addRow(item);
    });

    updateRanks();
    updateEmptyState();
    calculateAllRows();

    return true;
  } catch (error) {
    console.error(
      "저장 데이터 불러오기 실패:",
      error
    );

    return false;
  }
}

/* =========================================================
   31. 초기 선수 명단 불러오기
========================================================= */

function loadInitialPlayers() {
  recordBody.innerHTML = "";

  initialPlayers.forEach(player => {
    addRow(
      createEmptyPlayer(
        player.player,
        player.team
      )
    );
  });

  updateRanks();
  updateEmptyState();
  calculateAllRows();

  saveData();
}

/* =========================================================
   32. JSON 파일 저장
========================================================= */

if (saveFileBtn) {
  saveFileBtn.addEventListener("click", () => {
    try {
      const data = collectData();

      const fileContent =
        JSON.stringify(
          data,
          null,
          2
        );

      const blob =
        new Blob(
          [fileContent],
          {
            type:
              "application/json;charset=utf-8"
          }
        );

      const fileUrl =
        URL.createObjectURL(blob);

      const downloadLink =
        document.createElement("a");

      const today =
        new Date();

      const dateText = [
        today.getFullYear(),
        String(
          today.getMonth() + 1
        ).padStart(2, "0"),
        String(
          today.getDate()
        ).padStart(2, "0")
      ].join("-");

      downloadLink.href =
        fileUrl;

      downloadLink.download =
        `kbo-records-${dateText}.json`;

      document.body.appendChild(
        downloadLink
      );

      downloadLink.click();
      downloadLink.remove();

      URL.revokeObjectURL(
        fileUrl
      );

      showToast(
        "기록 파일을 저장했습니다.",
        "success"
      );
    } catch (error) {
      console.error(
        "파일 저장 실패:",
        error
      );

      showToast(
        "파일 저장에 실패했습니다.",
        "error"
      );
    }
  });
}

/* =========================================================
   33. JSON 파일 불러오기
========================================================= */

if (loadFileInput) {
  loadFileInput.addEventListener(
    "change",
    event => {
      const file =
        event.target.files?.[0];

      if (!file) return;

      document.body.classList.add(
        "loading"
      );

      const reader =
        new FileReader();

      reader.onload = loadEvent => {
        try {
          const importedData =
            JSON.parse(
              loadEvent.target.result
            );

          if (
            !Array.isArray(importedData)
          ) {
            throw new Error(
              "배열 형식이 아닙니다."
            );
          }

          recordBody.innerHTML = "";

          importedData.forEach(item => {
            const safeData =
              createEmptyPlayer(
                cleanText(
                  item.player || ""
                ),
                cleanText(
                  item.team || ""
                )
              );

            numericFields.forEach(
              field => {
                safeData[field] =
                  normalizeNumber(
                    item[field]
                  );
              }
            );

            addRow(safeData);
          });

          updateRanks();
          updateEmptyState();
          calculateAllRows();
          saveData();
          applySearch();

          showToast(
            "기록 파일을 불러왔습니다.",
            "success"
          );
        } catch (error) {
          console.error(
            "파일 불러오기 실패:",
            error
          );

          showToast(
            "올바른 기록 파일이 아닙니다.",
            "error"
          );
        } finally {
          document.body.classList.remove(
            "loading"
          );

          loadFileInput.value = "";
        }
      };

      reader.onerror = () => {
        document.body.classList.remove(
          "loading"
        );

        loadFileInput.value = "";

        showToast(
          "파일을 읽지 못했습니다.",
          "error"
        );
      };

      reader.readAsText(
        file,
        "UTF-8"
      );
    }
  );
}

/* =========================================================
   34. 숫자값 가져오기
========================================================= */

function getNumber(row, selector) {
  const cell =
    row.querySelector(selector);

  if (!cell) return 0;

  const valueElement =
    cell.querySelector(".cell-value");

  const rawText =
    valueElement
      ? valueElement.textContent
      : cell.textContent;

  const value =
    Number(rawText);

  return Number.isFinite(value)
    ? value
    : 0;
}

/* =========================================================
   35. 셀 텍스트 설정
========================================================= */

function setCellText(
  row,
  selector,
  value
) {
  const cell =
    row.querySelector(selector);

  if (!cell) return;

  cell.textContent =
    String(value);
}

/* =========================================================
   36. 비율 표시
========================================================= */

function formatRate(value) {
  const safeValue =
    Number.isFinite(value)
      ? value
      : 0;

  return safeValue
    .toFixed(3)
    .replace(/^0/, "");
}

/* =========================================================
   37. 입력 숫자 표시
========================================================= */

function formatInputNumber(value) {
  const safeValue =
    Number.isFinite(Number(value))
      ? Number(value)
      : 0;

  return String(
    Math.max(0, safeValue)
  );
}

/* =========================================================
   38. 숫자 정규화
========================================================= */

function normalizeNumber(value) {
  const cleaned =
    cleanNumberText(value);

  if (cleaned === "") {
    return "0";
  }

  const number =
    Number(cleaned);

  if (!Number.isFinite(number)) {
    return "0";
  }

  return formatInputNumber(number);
}

/* =========================================================
   39. 숫자 외 문자 제거
========================================================= */

function cleanNumberText(value) {
  const text =
    String(value ?? "")
      .replace(/[^0-9.]/g, "");

  const firstDotIndex =
    text.indexOf(".");

  if (firstDotIndex === -1) {
    return text;
  }

  return (
    text.slice(
      0,
      firstDotIndex + 1
    ) +
    text
      .slice(firstDotIndex + 1)
      .replace(/\./g, "")
  );
}

/* =========================================================
   40. 선수명·팀명 정리
========================================================= */

function cleanText(value) {
  return String(value ?? "")
    .replace(
      /[^가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9\s.]/g,
      ""
    )
    .replace(/\s{2,}/g, " ")
    .trimStart();
}

/* =========================================================
   41. 커서를 입력값 끝으로 이동
========================================================= */

function moveCursorToEnd(element) {
  if (!element) return;

  const selection =
    window.getSelection();

  if (!selection) return;

  const range =
    document.createRange();

  range.selectNodeContents(
    element
  );

  range.collapse(false);

  selection.removeAllRanges();
  selection.addRange(range);
}

/* =========================================================
   42. HTML 특수문자 처리
========================================================= */

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* =========================================================
   43. 알림 메시지
========================================================= */

function showToast(
  message,
  type = ""
) {
  const oldToast =
    document.querySelector(".toast");

  if (oldToast) {
    oldToast.remove();
  }

  const toast =
    document.createElement("div");

  toast.className =
    `toast ${type}`.trim();

  toast.textContent =
    message;

  document.body.appendChild(
    toast
  );

  window.setTimeout(() => {
    toast.classList.add("hide");
  }, 2200);

  window.setTimeout(() => {
    toast.remove();
  }, 2450);
}

/* =========================================================
   44. 붙여넣기 처리
========================================================= */

recordBody.addEventListener(
  "paste",
  event => {
    const target =
      event.target;

    if (
      !target.classList.contains(
        "cell-value"
      )
    ) {
      return;
    }

    event.preventDefault();

    const pastedText =
      event.clipboardData
        ?.getData("text") || "";

    const cleaned =
      cleanNumberText(
        pastedText
      );

    target.textContent =
      cleaned === ""
        ? "0"
        : cleaned;

    moveCursorToEnd(target);

    const row =
      target.closest("tr");

    calculateRow(row);
    requestSave();
  }
);

/* =========================================================
   45. 엔터키 입력 방지
========================================================= */

recordBody.addEventListener(
  "keydown",
  event => {
    const target =
      event.target;

    if (
      event.key === "Enter" &&
      (
        target.classList.contains(
          "cell-value"
        ) ||
        target.classList.contains(
          "player"
        ) ||
        target.classList.contains(
          "team"
        )
      )
    ) {
      event.preventDefault();

      target.blur();
    }
  }
);

/* =========================================================
   46. 페이지 종료 전 즉시 저장
========================================================= */

window.addEventListener(
  "beforeunload",
  () => {
    if (saveTimer) {
      window.clearTimeout(
        saveTimer
      );
    }

    saveData();
  }
);

/* =========================================================
   47. 초기 실행
========================================================= */

function initializeApp() {
  document.body.classList.add(
    "loading"
  );

  const loaded =
    loadSavedData();

  if (!loaded) {
    loadInitialPlayers();
  }

  calculateAllRows();
  updateRanks();
  updateEmptyState();
  updatePlayerCount();
  applySearch();

  setSaveStatus("saved");

  document.body.classList.remove(
    "loading"
  );
}

initializeApp();