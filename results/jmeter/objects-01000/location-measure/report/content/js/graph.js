/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 225.0, "minX": 0.0, "maxY": 3681.0, "series": [{"data": [[0.0, 225.0], [0.1, 260.0], [0.2, 264.0], [0.3, 267.0], [0.4, 270.0], [0.5, 273.0], [0.6, 277.0], [0.7, 281.0], [0.8, 283.0], [0.9, 285.0], [1.0, 287.0], [1.1, 290.0], [1.2, 291.0], [1.3, 292.0], [1.4, 294.0], [1.5, 297.0], [1.6, 300.0], [1.7, 301.0], [1.8, 303.0], [1.9, 305.0], [2.0, 306.0], [2.1, 307.0], [2.2, 308.0], [2.3, 309.0], [2.4, 309.0], [2.5, 310.0], [2.6, 311.0], [2.7, 312.0], [2.8, 313.0], [2.9, 313.0], [3.0, 314.0], [3.1, 315.0], [3.2, 315.0], [3.3, 316.0], [3.4, 317.0], [3.5, 318.0], [3.6, 319.0], [3.7, 320.0], [3.8, 321.0], [3.9, 323.0], [4.0, 325.0], [4.1, 326.0], [4.2, 327.0], [4.3, 328.0], [4.4, 329.0], [4.5, 331.0], [4.6, 332.0], [4.7, 334.0], [4.8, 334.0], [4.9, 335.0], [5.0, 336.0], [5.1, 338.0], [5.2, 339.0], [5.3, 340.0], [5.4, 342.0], [5.5, 343.0], [5.6, 344.0], [5.7, 345.0], [5.8, 345.0], [5.9, 346.0], [6.0, 347.0], [6.1, 347.0], [6.2, 348.0], [6.3, 349.0], [6.4, 349.0], [6.5, 350.0], [6.6, 350.0], [6.7, 351.0], [6.8, 351.0], [6.9, 353.0], [7.0, 353.0], [7.1, 354.0], [7.2, 355.0], [7.3, 355.0], [7.4, 356.0], [7.5, 357.0], [7.6, 358.0], [7.7, 359.0], [7.8, 359.0], [7.9, 360.0], [8.0, 360.0], [8.1, 361.0], [8.2, 362.0], [8.3, 363.0], [8.4, 363.0], [8.5, 364.0], [8.6, 365.0], [8.7, 365.0], [8.8, 366.0], [8.9, 367.0], [9.0, 368.0], [9.1, 368.0], [9.2, 369.0], [9.3, 369.0], [9.4, 370.0], [9.5, 370.0], [9.6, 371.0], [9.7, 372.0], [9.8, 373.0], [9.9, 373.0], [10.0, 374.0], [10.1, 374.0], [10.2, 375.0], [10.3, 375.0], [10.4, 375.0], [10.5, 376.0], [10.6, 377.0], [10.7, 377.0], [10.8, 378.0], [10.9, 378.0], [11.0, 379.0], [11.1, 379.0], [11.2, 380.0], [11.3, 380.0], [11.4, 380.0], [11.5, 381.0], [11.6, 381.0], [11.7, 382.0], [11.8, 382.0], [11.9, 382.0], [12.0, 383.0], [12.1, 384.0], [12.2, 384.0], [12.3, 384.0], [12.4, 385.0], [12.5, 385.0], [12.6, 385.0], [12.7, 386.0], [12.8, 387.0], [12.9, 387.0], [13.0, 388.0], [13.1, 388.0], [13.2, 388.0], [13.3, 389.0], [13.4, 389.0], [13.5, 390.0], [13.6, 391.0], [13.7, 392.0], [13.8, 392.0], [13.9, 393.0], [14.0, 393.0], [14.1, 394.0], [14.2, 395.0], [14.3, 395.0], [14.4, 395.0], [14.5, 396.0], [14.6, 396.0], [14.7, 397.0], [14.8, 398.0], [14.9, 398.0], [15.0, 399.0], [15.1, 400.0], [15.2, 400.0], [15.3, 400.0], [15.4, 401.0], [15.5, 402.0], [15.6, 402.0], [15.7, 403.0], [15.8, 404.0], [15.9, 404.0], [16.0, 405.0], [16.1, 405.0], [16.2, 405.0], [16.3, 406.0], [16.4, 406.0], [16.5, 407.0], [16.6, 408.0], [16.7, 408.0], [16.8, 409.0], [16.9, 410.0], [17.0, 410.0], [17.1, 411.0], [17.2, 411.0], [17.3, 412.0], [17.4, 412.0], [17.5, 413.0], [17.6, 413.0], [17.7, 414.0], [17.8, 414.0], [17.9, 415.0], [18.0, 415.0], [18.1, 415.0], [18.2, 416.0], [18.3, 416.0], [18.4, 417.0], [18.5, 417.0], [18.6, 418.0], [18.7, 418.0], [18.8, 418.0], [18.9, 419.0], [19.0, 419.0], [19.1, 420.0], [19.2, 420.0], [19.3, 420.0], [19.4, 421.0], [19.5, 421.0], [19.6, 422.0], [19.7, 422.0], [19.8, 423.0], [19.9, 423.0], [20.0, 423.0], [20.1, 424.0], [20.2, 424.0], [20.3, 424.0], [20.4, 425.0], [20.5, 425.0], [20.6, 426.0], [20.7, 426.0], [20.8, 427.0], [20.9, 427.0], [21.0, 428.0], [21.1, 428.0], [21.2, 428.0], [21.3, 429.0], [21.4, 429.0], [21.5, 429.0], [21.6, 430.0], [21.7, 430.0], [21.8, 431.0], [21.9, 431.0], [22.0, 432.0], [22.1, 432.0], [22.2, 432.0], [22.3, 433.0], [22.4, 433.0], [22.5, 433.0], [22.6, 433.0], [22.7, 434.0], [22.8, 434.0], [22.9, 434.0], [23.0, 435.0], [23.1, 435.0], [23.2, 436.0], [23.3, 436.0], [23.4, 436.0], [23.5, 437.0], [23.6, 437.0], [23.7, 437.0], [23.8, 438.0], [23.9, 438.0], [24.0, 438.0], [24.1, 439.0], [24.2, 439.0], [24.3, 439.0], [24.4, 440.0], [24.5, 440.0], [24.6, 441.0], [24.7, 441.0], [24.8, 442.0], [24.9, 442.0], [25.0, 442.0], [25.1, 443.0], [25.2, 443.0], [25.3, 443.0], [25.4, 444.0], [25.5, 444.0], [25.6, 444.0], [25.7, 445.0], [25.8, 445.0], [25.9, 445.0], [26.0, 445.0], [26.1, 446.0], [26.2, 446.0], [26.3, 446.0], [26.4, 447.0], [26.5, 447.0], [26.6, 447.0], [26.7, 448.0], [26.8, 448.0], [26.9, 448.0], [27.0, 449.0], [27.1, 449.0], [27.2, 449.0], [27.3, 449.0], [27.4, 450.0], [27.5, 450.0], [27.6, 451.0], [27.7, 451.0], [27.8, 451.0], [27.9, 452.0], [28.0, 452.0], [28.1, 452.0], [28.2, 453.0], [28.3, 453.0], [28.4, 453.0], [28.5, 453.0], [28.6, 453.0], [28.7, 454.0], [28.8, 454.0], [28.9, 454.0], [29.0, 455.0], [29.1, 455.0], [29.2, 455.0], [29.3, 455.0], [29.4, 456.0], [29.5, 456.0], [29.6, 457.0], [29.7, 457.0], [29.8, 457.0], [29.9, 458.0], [30.0, 458.0], [30.1, 458.0], [30.2, 459.0], [30.3, 459.0], [30.4, 459.0], [30.5, 459.0], [30.6, 459.0], [30.7, 460.0], [30.8, 460.0], [30.9, 460.0], [31.0, 460.0], [31.1, 461.0], [31.2, 461.0], [31.3, 461.0], [31.4, 462.0], [31.5, 462.0], [31.6, 462.0], [31.7, 462.0], [31.8, 463.0], [31.9, 463.0], [32.0, 463.0], [32.1, 464.0], [32.2, 464.0], [32.3, 464.0], [32.4, 465.0], [32.5, 465.0], [32.6, 465.0], [32.7, 465.0], [32.8, 466.0], [32.9, 466.0], [33.0, 466.0], [33.1, 466.0], [33.2, 467.0], [33.3, 467.0], [33.4, 468.0], [33.5, 468.0], [33.6, 468.0], [33.7, 469.0], [33.8, 469.0], [33.9, 469.0], [34.0, 470.0], [34.1, 470.0], [34.2, 470.0], [34.3, 471.0], [34.4, 471.0], [34.5, 471.0], [34.6, 472.0], [34.7, 472.0], [34.8, 472.0], [34.9, 473.0], [35.0, 473.0], [35.1, 473.0], [35.2, 474.0], [35.3, 474.0], [35.4, 474.0], [35.5, 474.0], [35.6, 475.0], [35.7, 475.0], [35.8, 475.0], [35.9, 476.0], [36.0, 476.0], [36.1, 476.0], [36.2, 477.0], [36.3, 477.0], [36.4, 477.0], [36.5, 478.0], [36.6, 478.0], [36.7, 478.0], [36.8, 478.0], [36.9, 479.0], [37.0, 479.0], [37.1, 480.0], [37.2, 480.0], [37.3, 480.0], [37.4, 481.0], [37.5, 481.0], [37.6, 481.0], [37.7, 482.0], [37.8, 482.0], [37.9, 482.0], [38.0, 482.0], [38.1, 483.0], [38.2, 483.0], [38.3, 483.0], [38.4, 483.0], [38.5, 484.0], [38.6, 484.0], [38.7, 484.0], [38.8, 484.0], [38.9, 485.0], [39.0, 485.0], [39.1, 485.0], [39.2, 485.0], [39.3, 485.0], [39.4, 486.0], [39.5, 486.0], [39.6, 486.0], [39.7, 486.0], [39.8, 487.0], [39.9, 487.0], [40.0, 487.0], [40.1, 487.0], [40.2, 488.0], [40.3, 488.0], [40.4, 488.0], [40.5, 489.0], [40.6, 489.0], [40.7, 489.0], [40.8, 490.0], [40.9, 490.0], [41.0, 491.0], [41.1, 491.0], [41.2, 491.0], [41.3, 491.0], [41.4, 492.0], [41.5, 492.0], [41.6, 492.0], [41.7, 493.0], [41.8, 493.0], [41.9, 493.0], [42.0, 493.0], [42.1, 494.0], [42.2, 494.0], [42.3, 494.0], [42.4, 494.0], [42.5, 495.0], [42.6, 495.0], [42.7, 495.0], [42.8, 496.0], [42.9, 496.0], [43.0, 496.0], [43.1, 497.0], [43.2, 497.0], [43.3, 497.0], [43.4, 497.0], [43.5, 498.0], [43.6, 498.0], [43.7, 498.0], [43.8, 499.0], [43.9, 499.0], [44.0, 499.0], [44.1, 499.0], [44.2, 499.0], [44.3, 500.0], [44.4, 500.0], [44.5, 500.0], [44.6, 500.0], [44.7, 501.0], [44.8, 501.0], [44.9, 501.0], [45.0, 501.0], [45.1, 502.0], [45.2, 502.0], [45.3, 502.0], [45.4, 503.0], [45.5, 503.0], [45.6, 503.0], [45.7, 504.0], [45.8, 504.0], [45.9, 504.0], [46.0, 505.0], [46.1, 505.0], [46.2, 505.0], [46.3, 506.0], [46.4, 506.0], [46.5, 506.0], [46.6, 506.0], [46.7, 506.0], [46.8, 507.0], [46.9, 507.0], [47.0, 507.0], [47.1, 507.0], [47.2, 508.0], [47.3, 508.0], [47.4, 508.0], [47.5, 508.0], [47.6, 509.0], [47.7, 509.0], [47.8, 509.0], [47.9, 510.0], [48.0, 510.0], [48.1, 510.0], [48.2, 510.0], [48.3, 511.0], [48.4, 511.0], [48.5, 512.0], [48.6, 512.0], [48.7, 512.0], [48.8, 513.0], [48.9, 513.0], [49.0, 513.0], [49.1, 513.0], [49.2, 514.0], [49.3, 514.0], [49.4, 514.0], [49.5, 514.0], [49.6, 515.0], [49.7, 515.0], [49.8, 515.0], [49.9, 516.0], [50.0, 516.0], [50.1, 516.0], [50.2, 517.0], [50.3, 517.0], [50.4, 517.0], [50.5, 517.0], [50.6, 518.0], [50.7, 518.0], [50.8, 518.0], [50.9, 518.0], [51.0, 519.0], [51.1, 519.0], [51.2, 519.0], [51.3, 519.0], [51.4, 520.0], [51.5, 520.0], [51.6, 520.0], [51.7, 520.0], [51.8, 521.0], [51.9, 521.0], [52.0, 521.0], [52.1, 521.0], [52.2, 522.0], [52.3, 522.0], [52.4, 522.0], [52.5, 522.0], [52.6, 523.0], [52.7, 523.0], [52.8, 523.0], [52.9, 524.0], [53.0, 524.0], [53.1, 524.0], [53.2, 524.0], [53.3, 525.0], [53.4, 525.0], [53.5, 525.0], [53.6, 525.0], [53.7, 526.0], [53.8, 526.0], [53.9, 526.0], [54.0, 527.0], [54.1, 527.0], [54.2, 527.0], [54.3, 528.0], [54.4, 528.0], [54.5, 529.0], [54.6, 529.0], [54.7, 529.0], [54.8, 529.0], [54.9, 530.0], [55.0, 530.0], [55.1, 530.0], [55.2, 531.0], [55.3, 531.0], [55.4, 531.0], [55.5, 532.0], [55.6, 532.0], [55.7, 532.0], [55.8, 532.0], [55.9, 533.0], [56.0, 533.0], [56.1, 533.0], [56.2, 534.0], [56.3, 534.0], [56.4, 534.0], [56.5, 534.0], [56.6, 534.0], [56.7, 535.0], [56.8, 535.0], [56.9, 535.0], [57.0, 535.0], [57.1, 536.0], [57.2, 536.0], [57.3, 536.0], [57.4, 537.0], [57.5, 537.0], [57.6, 537.0], [57.7, 537.0], [57.8, 537.0], [57.9, 538.0], [58.0, 538.0], [58.1, 538.0], [58.2, 539.0], [58.3, 539.0], [58.4, 539.0], [58.5, 539.0], [58.6, 540.0], [58.7, 540.0], [58.8, 540.0], [58.9, 540.0], [59.0, 541.0], [59.1, 541.0], [59.2, 541.0], [59.3, 542.0], [59.4, 542.0], [59.5, 542.0], [59.6, 543.0], [59.7, 543.0], [59.8, 543.0], [59.9, 544.0], [60.0, 544.0], [60.1, 544.0], [60.2, 544.0], [60.3, 544.0], [60.4, 545.0], [60.5, 545.0], [60.6, 545.0], [60.7, 546.0], [60.8, 546.0], [60.9, 546.0], [61.0, 546.0], [61.1, 547.0], [61.2, 547.0], [61.3, 547.0], [61.4, 547.0], [61.5, 548.0], [61.6, 548.0], [61.7, 548.0], [61.8, 548.0], [61.9, 549.0], [62.0, 549.0], [62.1, 549.0], [62.2, 549.0], [62.3, 550.0], [62.4, 550.0], [62.5, 550.0], [62.6, 550.0], [62.7, 551.0], [62.8, 551.0], [62.9, 551.0], [63.0, 551.0], [63.1, 552.0], [63.2, 552.0], [63.3, 552.0], [63.4, 552.0], [63.5, 553.0], [63.6, 553.0], [63.7, 553.0], [63.8, 553.0], [63.9, 554.0], [64.0, 554.0], [64.1, 554.0], [64.2, 555.0], [64.3, 555.0], [64.4, 555.0], [64.5, 555.0], [64.6, 556.0], [64.7, 556.0], [64.8, 556.0], [64.9, 557.0], [65.0, 557.0], [65.1, 557.0], [65.2, 557.0], [65.3, 558.0], [65.4, 558.0], [65.5, 558.0], [65.6, 559.0], [65.7, 559.0], [65.8, 559.0], [65.9, 559.0], [66.0, 560.0], [66.1, 560.0], [66.2, 560.0], [66.3, 561.0], [66.4, 561.0], [66.5, 561.0], [66.6, 561.0], [66.7, 562.0], [66.8, 562.0], [66.9, 563.0], [67.0, 563.0], [67.1, 563.0], [67.2, 564.0], [67.3, 564.0], [67.4, 564.0], [67.5, 564.0], [67.6, 565.0], [67.7, 565.0], [67.8, 565.0], [67.9, 566.0], [68.0, 566.0], [68.1, 566.0], [68.2, 567.0], [68.3, 567.0], [68.4, 567.0], [68.5, 568.0], [68.6, 568.0], [68.7, 568.0], [68.8, 569.0], [68.9, 569.0], [69.0, 569.0], [69.1, 570.0], [69.2, 570.0], [69.3, 571.0], [69.4, 571.0], [69.5, 571.0], [69.6, 572.0], [69.7, 572.0], [69.8, 573.0], [69.9, 573.0], [70.0, 573.0], [70.1, 573.0], [70.2, 574.0], [70.3, 574.0], [70.4, 574.0], [70.5, 575.0], [70.6, 575.0], [70.7, 575.0], [70.8, 576.0], [70.9, 576.0], [71.0, 576.0], [71.1, 577.0], [71.2, 577.0], [71.3, 578.0], [71.4, 578.0], [71.5, 578.0], [71.6, 579.0], [71.7, 579.0], [71.8, 580.0], [71.9, 580.0], [72.0, 580.0], [72.1, 581.0], [72.2, 581.0], [72.3, 581.0], [72.4, 582.0], [72.5, 582.0], [72.6, 582.0], [72.7, 583.0], [72.8, 583.0], [72.9, 584.0], [73.0, 584.0], [73.1, 585.0], [73.2, 585.0], [73.3, 586.0], [73.4, 586.0], [73.5, 587.0], [73.6, 587.0], [73.7, 588.0], [73.8, 588.0], [73.9, 589.0], [74.0, 589.0], [74.1, 590.0], [74.2, 590.0], [74.3, 591.0], [74.4, 591.0], [74.5, 592.0], [74.6, 592.0], [74.7, 593.0], [74.8, 593.0], [74.9, 594.0], [75.0, 594.0], [75.1, 595.0], [75.2, 596.0], [75.3, 596.0], [75.4, 597.0], [75.5, 597.0], [75.6, 598.0], [75.7, 598.0], [75.8, 599.0], [75.9, 599.0], [76.0, 600.0], [76.1, 601.0], [76.2, 601.0], [76.3, 601.0], [76.4, 602.0], [76.5, 602.0], [76.6, 603.0], [76.7, 603.0], [76.8, 604.0], [76.9, 604.0], [77.0, 604.0], [77.1, 605.0], [77.2, 605.0], [77.3, 606.0], [77.4, 606.0], [77.5, 607.0], [77.6, 607.0], [77.7, 608.0], [77.8, 608.0], [77.9, 608.0], [78.0, 609.0], [78.1, 610.0], [78.2, 610.0], [78.3, 610.0], [78.4, 611.0], [78.5, 612.0], [78.6, 612.0], [78.7, 613.0], [78.8, 613.0], [78.9, 614.0], [79.0, 614.0], [79.1, 615.0], [79.2, 615.0], [79.3, 616.0], [79.4, 616.0], [79.5, 617.0], [79.6, 617.0], [79.7, 618.0], [79.8, 619.0], [79.9, 619.0], [80.0, 620.0], [80.1, 621.0], [80.2, 621.0], [80.3, 622.0], [80.4, 622.0], [80.5, 623.0], [80.6, 623.0], [80.7, 624.0], [80.8, 625.0], [80.9, 625.0], [81.0, 626.0], [81.1, 627.0], [81.2, 627.0], [81.3, 628.0], [81.4, 628.0], [81.5, 629.0], [81.6, 629.0], [81.7, 630.0], [81.8, 631.0], [81.9, 631.0], [82.0, 632.0], [82.1, 633.0], [82.2, 634.0], [82.3, 634.0], [82.4, 634.0], [82.5, 635.0], [82.6, 635.0], [82.7, 636.0], [82.8, 637.0], [82.9, 638.0], [83.0, 639.0], [83.1, 639.0], [83.2, 640.0], [83.3, 640.0], [83.4, 641.0], [83.5, 641.0], [83.6, 642.0], [83.7, 643.0], [83.8, 643.0], [83.9, 644.0], [84.0, 645.0], [84.1, 645.0], [84.2, 646.0], [84.3, 647.0], [84.4, 648.0], [84.5, 648.0], [84.6, 649.0], [84.7, 650.0], [84.8, 650.0], [84.9, 651.0], [85.0, 651.0], [85.1, 651.0], [85.2, 652.0], [85.3, 652.0], [85.4, 653.0], [85.5, 654.0], [85.6, 654.0], [85.7, 655.0], [85.8, 655.0], [85.9, 656.0], [86.0, 657.0], [86.1, 658.0], [86.2, 658.0], [86.3, 659.0], [86.4, 659.0], [86.5, 660.0], [86.6, 660.0], [86.7, 661.0], [86.8, 662.0], [86.9, 663.0], [87.0, 664.0], [87.1, 664.0], [87.2, 665.0], [87.3, 665.0], [87.4, 666.0], [87.5, 667.0], [87.6, 667.0], [87.7, 669.0], [87.8, 669.0], [87.9, 670.0], [88.0, 670.0], [88.1, 672.0], [88.2, 673.0], [88.3, 674.0], [88.4, 675.0], [88.5, 676.0], [88.6, 676.0], [88.7, 677.0], [88.8, 678.0], [88.9, 679.0], [89.0, 680.0], [89.1, 681.0], [89.2, 682.0], [89.3, 684.0], [89.4, 685.0], [89.5, 685.0], [89.6, 686.0], [89.7, 687.0], [89.8, 688.0], [89.9, 689.0], [90.0, 689.0], [90.1, 690.0], [90.2, 691.0], [90.3, 692.0], [90.4, 693.0], [90.5, 694.0], [90.6, 694.0], [90.7, 695.0], [90.8, 696.0], [90.9, 697.0], [91.0, 698.0], [91.1, 699.0], [91.2, 700.0], [91.3, 701.0], [91.4, 702.0], [91.5, 702.0], [91.6, 704.0], [91.7, 704.0], [91.8, 705.0], [91.9, 706.0], [92.0, 708.0], [92.1, 709.0], [92.2, 710.0], [92.3, 712.0], [92.4, 713.0], [92.5, 713.0], [92.6, 715.0], [92.7, 717.0], [92.8, 718.0], [92.9, 719.0], [93.0, 720.0], [93.1, 722.0], [93.2, 723.0], [93.3, 724.0], [93.4, 726.0], [93.5, 727.0], [93.6, 729.0], [93.7, 730.0], [93.8, 731.0], [93.9, 733.0], [94.0, 735.0], [94.1, 737.0], [94.2, 738.0], [94.3, 740.0], [94.4, 743.0], [94.5, 745.0], [94.6, 746.0], [94.7, 748.0], [94.8, 749.0], [94.9, 750.0], [95.0, 752.0], [95.1, 753.0], [95.2, 755.0], [95.3, 756.0], [95.4, 757.0], [95.5, 760.0], [95.6, 763.0], [95.7, 766.0], [95.8, 773.0], [95.9, 780.0], [96.0, 784.0], [96.1, 788.0], [96.2, 792.0], [96.3, 799.0], [96.4, 802.0], [96.5, 808.0], [96.6, 818.0], [96.7, 826.0], [96.8, 845.0], [96.9, 853.0], [97.0, 861.0], [97.1, 869.0], [97.2, 875.0], [97.3, 884.0], [97.4, 892.0], [97.5, 911.0], [97.6, 939.0], [97.7, 964.0], [97.8, 999.0], [97.9, 1021.0], [98.0, 1033.0], [98.1, 1047.0], [98.2, 1067.0], [98.3, 1080.0], [98.4, 1099.0], [98.5, 1125.0], [98.6, 1146.0], [98.7, 1188.0], [98.8, 1221.0], [98.9, 1234.0], [99.0, 1295.0], [99.1, 1321.0], [99.2, 1353.0], [99.3, 1404.0], [99.4, 1792.0], [99.5, 2017.0], [99.6, 2387.0], [99.7, 2525.0], [99.8, 2646.0], [99.9, 2691.0], [100.0, 3681.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 200.0, "maxY": 3368.0, "series": [{"data": [[600.0, 1619.0], [700.0, 549.0], [800.0, 122.0], [900.0, 37.0], [1000.0, 64.0], [1100.0, 37.0], [1200.0, 28.0], [1300.0, 29.0], [1400.0, 8.0], [1500.0, 2.0], [1600.0, 1.0], [1700.0, 2.0], [1800.0, 4.0], [1900.0, 5.0], [2000.0, 2.0], [2100.0, 2.0], [2300.0, 7.0], [2200.0, 1.0], [2400.0, 10.0], [2500.0, 6.0], [2600.0, 18.0], [2800.0, 1.0], [2700.0, 1.0], [3000.0, 2.0], [3100.0, 1.0], [200.0, 169.0], [3200.0, 2.0], [3600.0, 1.0], [300.0, 1436.0], [400.0, 3106.0], [500.0, 3368.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3600.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 68.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5822.0, "series": [{"data": [[0.0, 4750.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5822.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 68.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 47.7189390414146, "minX": 1.79683638E12, "maxY": 50.0, "series": [{"data": [[1.79683638E12, 47.7189390414146], [1.7968365E12, 49.59802955665025], [1.79683644E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968365E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 380.3, "minX": 1.0, "maxY": 1634.0, "series": [{"data": [[2.0, 784.0], [3.0, 654.0], [4.0, 658.0], [5.0, 660.0], [6.0, 662.0], [7.0, 667.0], [8.0, 674.0], [9.0, 679.0], [10.0, 677.0], [11.0, 934.0], [12.0, 658.0], [13.0, 539.0], [14.0, 881.5], [15.0, 754.0], [16.0, 537.0], [17.0, 752.0], [18.0, 664.6666666666666], [19.0, 643.5], [20.0, 1634.0], [21.0, 1213.4285714285713], [22.0, 380.3], [23.0, 1532.142857142857], [24.0, 572.0], [25.0, 647.6999999999999], [26.0, 695.9090909090909], [27.0, 727.1], [28.0, 482.52941176470586], [29.0, 593.8], [30.0, 637.6363636363635], [31.0, 640.6363636363637], [32.0, 620.4545454545454], [33.0, 538.0], [34.0, 566.3076923076923], [35.0, 507.9444444444445], [36.0, 469.33333333333337], [37.0, 565.4999999999999], [38.0, 521.5789473684209], [39.0, 471.88235294117646], [40.0, 477.6875], [41.0, 483.70000000000005], [42.0, 459.29411764705884], [43.0, 497.69230769230774], [44.0, 540.1578947368421], [45.0, 515.0454545454544], [46.0, 518.0], [47.0, 707.6153846153846], [48.0, 720.0833333333334], [49.0, 844.8750000000001], [50.0, 537.9273933834231], [1.0, 784.0]], "isOverall": false, "label": "location", "isController": false}, {"data": [[49.42424812030073, 540.6750000000021]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 6375.366666666667, "minX": 1.79683638E12, "maxY": 25123.483333333334, "series": [{"data": [[1.79683638E12, 9914.433333333332], [1.7968365E12, 14046.666666666666], [1.79683644E12, 25123.483333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683638E12, 6375.366666666667], [1.7968365E12, 9033.5], [1.79683644E12, 16156.466666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968365E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 522.0097719869697, "minX": 1.79683638E12, "maxY": 549.1281674623575, "series": [{"data": [[1.79683638E12, 522.0097719869697], [1.7968365E12, 538.7293924466348], [1.79683644E12, 549.1281674623575]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968365E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 521.9604467194042, "minX": 1.79683638E12, "maxY": 549.1092544987142, "series": [{"data": [[1.79683638E12, 521.9604467194042], [1.7968365E12, 538.7198686371091], [1.79683644E12, 549.1092544987142]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968365E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79683638E12, "maxY": 13.988366682177777, "series": [{"data": [[1.79683638E12, 13.988366682177777], [1.7968365E12, 0.0], [1.79683644E12, 2.843004039662132]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968365E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 225.0, "minX": 1.79683638E12, "maxY": 3681.0, "series": [{"data": [[1.79683638E12, 3681.0], [1.7968365E12, 1297.0], [1.79683644E12, 2693.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683638E12, 677.0], [1.7968365E12, 702.4000000000001], [1.79683644E12, 676.3000000000002]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683638E12, 1131.5], [1.7968365E12, 1160.4799999999996], [1.79683644E12, 1799.9499999999962]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683638E12, 874.5], [1.7968365E12, 755.0], [1.79683644E12, 740.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683638E12, 225.0], [1.7968365E12, 254.0], [1.79683644E12, 258.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683638E12, 478.0], [1.7968365E12, 527.0], [1.79683644E12, 525.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968365E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 337.5, "minX": 2.0, "maxY": 2589.5, "series": [{"data": [[2.0, 1209.5], [5.0, 751.0], [14.0, 1612.5], [17.0, 2418.0], [30.0, 403.0], [36.0, 2589.5], [45.0, 1033.0], [44.0, 664.0], [47.0, 506.0], [50.0, 702.0], [54.0, 541.0], [58.0, 618.5], [62.0, 1150.0], [66.0, 957.5], [65.0, 698.0], [67.0, 776.0], [71.0, 685.0], [68.0, 556.0], [75.0, 656.5], [73.0, 610.0], [79.0, 586.0], [76.0, 649.5], [78.0, 737.5], [77.0, 562.0], [81.0, 552.5], [80.0, 652.5], [82.0, 607.0], [83.0, 621.0], [85.0, 545.5], [86.0, 556.5], [87.0, 558.0], [91.0, 549.0], [90.0, 563.5], [88.0, 531.0], [89.0, 562.0], [92.0, 483.0], [94.0, 519.0], [95.0, 551.0], [93.0, 496.0], [98.0, 522.0], [97.0, 536.5], [96.0, 542.0], [99.0, 519.0], [101.0, 490.0], [100.0, 499.5], [103.0, 439.0], [102.0, 509.0], [107.0, 462.0], [105.0, 500.0], [104.0, 503.5], [106.0, 559.5], [111.0, 449.5], [109.0, 480.5], [112.0, 402.0], [114.0, 451.5], [113.0, 476.0], [116.0, 452.0], [120.0, 393.5], [124.0, 337.5], [125.0, 439.0], [128.0, 395.5], [129.0, 439.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 129.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 337.5, "minX": 2.0, "maxY": 2589.5, "series": [{"data": [[2.0, 1198.5], [5.0, 751.0], [14.0, 1612.5], [17.0, 2418.0], [30.0, 403.0], [36.0, 2589.5], [45.0, 1033.0], [44.0, 664.0], [47.0, 506.0], [50.0, 702.0], [54.0, 541.0], [58.0, 618.5], [62.0, 1150.0], [66.0, 957.5], [65.0, 698.0], [67.0, 776.0], [71.0, 685.0], [68.0, 556.0], [75.0, 656.5], [73.0, 610.0], [79.0, 586.0], [76.0, 649.5], [78.0, 737.5], [77.0, 562.0], [81.0, 552.0], [80.0, 652.5], [82.0, 607.0], [83.0, 621.0], [85.0, 545.5], [86.0, 556.0], [87.0, 558.0], [91.0, 549.0], [90.0, 563.0], [88.0, 531.0], [89.0, 562.0], [92.0, 483.0], [94.0, 519.0], [95.0, 551.0], [93.0, 496.0], [98.0, 522.0], [97.0, 536.5], [96.0, 542.0], [99.0, 519.0], [101.0, 490.0], [100.0, 499.5], [103.0, 439.0], [102.0, 509.0], [107.0, 462.0], [105.0, 500.0], [104.0, 503.5], [106.0, 559.5], [111.0, 449.5], [109.0, 480.5], [112.0, 402.0], [114.0, 451.5], [113.0, 476.0], [116.0, 452.0], [120.0, 393.5], [124.0, 337.5], [125.0, 439.0], [128.0, 395.0], [129.0, 439.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 129.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 36.65, "minX": 1.79683638E12, "maxY": 90.75, "series": [{"data": [[1.79683638E12, 36.65], [1.7968365E12, 49.93333333333333], [1.79683644E12, 90.75]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968365E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 35.81666666666667, "minX": 1.79683638E12, "maxY": 90.76666666666667, "series": [{"data": [[1.79683638E12, 35.81666666666667], [1.7968365E12, 50.75], [1.79683644E12, 90.76666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968365E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 35.81666666666667, "minX": 1.79683638E12, "maxY": 90.76666666666667, "series": [{"data": [[1.79683638E12, 35.81666666666667], [1.7968365E12, 50.75], [1.79683644E12, 90.76666666666667]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968365E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 35.81666666666667, "minX": 1.79683638E12, "maxY": 90.76666666666667, "series": [{"data": [[1.79683638E12, 35.81666666666667], [1.7968365E12, 50.75], [1.79683644E12, 90.76666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968365E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

