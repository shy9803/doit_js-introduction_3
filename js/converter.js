var sUnit = document.querySelector("#s-unit"); // 왼쪽 필드의 단위
var tUnit = document.querySelector("#t-unit"); // 오른쪽 필드의 단위
var cToF = true; // 섭씨에서 화씨로 변환 (Celsius To Fashrenheit)

var source = document.querySelector("#s-value"); // 왼쪽 텍스트 필드
var target = document.querySelector("#t-value"); // 오른쪽 텍스트 필드

// 1. 상태에 따라 단위 바꾸기
function exUnit() {
  // true <-> false 변환 : Not 연산자 사용 가능 (cToF = !cToF;)
  source.value = ""; // 왼쪽 텍스트 필드 값 지움
  target.value = ""; // 오른쪽 텍스트 필드 값 지움

  if(cToF) { // 현재 '섭씨'에서 '화씨'로 변환 상태라면
    cToF = false; // '화씨'에서 '섭씨' 변환 상태로 바꿈
    sUnit.innerHTML = "&#8457;"; // 왼쪽 단위 필드에 화씨 기호
    tUnit.innerHTML = "&#8451;"; // 오른쪽 단위 필드에 섭씨 기호
  } else { // 현재 '화씨'에서 '섭씨' 변환 상태로 바꿈
    cToF = true; // '섭씨'에서 '화씨' 변환 상태로 바꿈
    sUnit.innerHTML = "&#8451;"; // 왼쪽 단위 필드에 섭씨 기호
    tUnit.innerHTML = "&#8457;"; // 오른쪽 단위 필드에 화씨 기호
  }
}

// 2. 상태에 따라 값 변환하기
function converter() {
  if(cToF) {
    target.value = source.value * 1.8 + 32; // 섭씨 -> 화씨 계산
  } else {
    target.value = (source.value - 32) / 1.8; // 화씨 -> 섭씨 계산
  }
}

// 3. 계산 값 반올림하기
// toFixed() 메서드 사용 -> 소수점 이하 자리수 표시 지정 (소수점 이하 2자리: 결괏값.toFixed(2))
function converter() {
  if(cToF) {
    target.value = (source.value * 1.8 + 32).toFixed(2);
  } else {
    target.value = ((source.value - 32) / 1.8).toFixed(2);
  }
}
