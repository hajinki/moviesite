// src/components/Header.jsx

import React from 'react';

const Header = () => {
  // 이미지 링크들 (임시로 변수에 저장하여 가독성을 높였습니다)
  const menuIcon = "https://img.megabox.co.kr/static/pc/images/common/ico/ico-sitemap.png";
  const searchIcon = "https://img.megabox.co.kr/static/pc/images/common/ico/ico-search.png";
  const scheduleIcon = "https://img.megabox.co.kr/static/pc/images/common/ico/ico-schedule.png";
  const mymegaIcon = "https://img.megabox.co.kr/static/pc/images/common/ico/ico-mymega.png";

  return (
    <header className="main-header">
      {/* 왼쪽 메뉴 버튼 */}
      <div className="header-left">
        <button className="icon-button">
          <img src={menuIcon} alt="메뉴" />
        </button>
      </div>

      {/* 가운데 제목 영역 */}
      <div className="header-title">
        <h1>React Cinema</h1>
        <p>Beyond The Screen</p>
      </div>

      {/* 오른쪽 아이콘 버튼 영역 */}
      <div className="header-right">
        <button className="icon-button">
          <img src={scheduleIcon} alt="달력" />
        </button>
        <button className="icon-button">
          <img src={mymegaIcon} alt="마이페이지" />
        </button>
      </div>

      {/* 검색 버튼은 왼쪽과 모양이 달랐으므로 별도로 처리하거나, 디자인에 맞춰 배치 */}
      {/* 예시 이미지에서는 검색과 메뉴 버튼이 좌우 끝에 위치했습니다. */}
      {/* 검색 버튼을 좌측에 두거나, 디자인에 맞게 위치를 조정해야 합니다. */}
    </header>
  );
};

export default Header;