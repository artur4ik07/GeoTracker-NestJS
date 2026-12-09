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
        data: {"result": {"minY": 37.0, "minX": 0.0, "maxY": 1987.0, "series": [{"data": [[0.0, 37.0], [0.1, 81.0], [0.2, 126.0], [0.3, 147.0], [0.4, 161.0], [0.5, 173.0], [0.6, 185.0], [0.7, 197.0], [0.8, 209.0], [0.9, 217.0], [1.0, 225.0], [1.1, 236.0], [1.2, 249.0], [1.3, 256.0], [1.4, 260.0], [1.5, 276.0], [1.6, 283.0], [1.7, 291.0], [1.8, 299.0], [1.9, 303.0], [2.0, 307.0], [2.1, 310.0], [2.2, 314.0], [2.3, 318.0], [2.4, 322.0], [2.5, 325.0], [2.6, 329.0], [2.7, 331.0], [2.8, 332.0], [2.9, 334.0], [3.0, 335.0], [3.1, 337.0], [3.2, 339.0], [3.3, 340.0], [3.4, 341.0], [3.5, 343.0], [3.6, 344.0], [3.7, 346.0], [3.8, 347.0], [3.9, 349.0], [4.0, 350.0], [4.1, 351.0], [4.2, 352.0], [4.3, 354.0], [4.4, 355.0], [4.5, 356.0], [4.6, 358.0], [4.7, 358.0], [4.8, 360.0], [4.9, 360.0], [5.0, 361.0], [5.1, 362.0], [5.2, 363.0], [5.3, 364.0], [5.4, 364.0], [5.5, 366.0], [5.6, 366.0], [5.7, 367.0], [5.8, 368.0], [5.9, 369.0], [6.0, 370.0], [6.1, 371.0], [6.2, 372.0], [6.3, 373.0], [6.4, 374.0], [6.5, 375.0], [6.6, 375.0], [6.7, 376.0], [6.8, 377.0], [6.9, 377.0], [7.0, 377.0], [7.1, 378.0], [7.2, 378.0], [7.3, 379.0], [7.4, 380.0], [7.5, 380.0], [7.6, 380.0], [7.7, 381.0], [7.8, 381.0], [7.9, 382.0], [8.0, 382.0], [8.1, 383.0], [8.2, 384.0], [8.3, 384.0], [8.4, 384.0], [8.5, 385.0], [8.6, 385.0], [8.7, 386.0], [8.8, 386.0], [8.9, 387.0], [9.0, 387.0], [9.1, 388.0], [9.2, 388.0], [9.3, 388.0], [9.4, 389.0], [9.5, 389.0], [9.6, 389.0], [9.7, 390.0], [9.8, 390.0], [9.9, 391.0], [10.0, 391.0], [10.1, 391.0], [10.2, 392.0], [10.3, 392.0], [10.4, 392.0], [10.5, 393.0], [10.6, 393.0], [10.7, 393.0], [10.8, 394.0], [10.9, 394.0], [11.0, 395.0], [11.1, 395.0], [11.2, 396.0], [11.3, 396.0], [11.4, 397.0], [11.5, 397.0], [11.6, 397.0], [11.7, 398.0], [11.8, 398.0], [11.9, 398.0], [12.0, 399.0], [12.1, 399.0], [12.2, 400.0], [12.3, 400.0], [12.4, 401.0], [12.5, 401.0], [12.6, 402.0], [12.7, 402.0], [12.8, 402.0], [12.9, 403.0], [13.0, 403.0], [13.1, 404.0], [13.2, 404.0], [13.3, 405.0], [13.4, 405.0], [13.5, 405.0], [13.6, 406.0], [13.7, 406.0], [13.8, 407.0], [13.9, 407.0], [14.0, 407.0], [14.1, 408.0], [14.2, 408.0], [14.3, 409.0], [14.4, 409.0], [14.5, 410.0], [14.6, 410.0], [14.7, 410.0], [14.8, 411.0], [14.9, 411.0], [15.0, 411.0], [15.1, 411.0], [15.2, 412.0], [15.3, 412.0], [15.4, 413.0], [15.5, 413.0], [15.6, 413.0], [15.7, 414.0], [15.8, 414.0], [15.9, 415.0], [16.0, 415.0], [16.1, 416.0], [16.2, 416.0], [16.3, 416.0], [16.4, 416.0], [16.5, 417.0], [16.6, 417.0], [16.7, 417.0], [16.8, 418.0], [16.9, 418.0], [17.0, 419.0], [17.1, 419.0], [17.2, 420.0], [17.3, 420.0], [17.4, 420.0], [17.5, 421.0], [17.6, 421.0], [17.7, 422.0], [17.8, 422.0], [17.9, 423.0], [18.0, 423.0], [18.1, 424.0], [18.2, 424.0], [18.3, 424.0], [18.4, 425.0], [18.5, 425.0], [18.6, 426.0], [18.7, 426.0], [18.8, 427.0], [18.9, 427.0], [19.0, 427.0], [19.1, 428.0], [19.2, 428.0], [19.3, 429.0], [19.4, 429.0], [19.5, 430.0], [19.6, 430.0], [19.7, 430.0], [19.8, 431.0], [19.9, 431.0], [20.0, 432.0], [20.1, 432.0], [20.2, 433.0], [20.3, 433.0], [20.4, 434.0], [20.5, 434.0], [20.6, 434.0], [20.7, 435.0], [20.8, 435.0], [20.9, 436.0], [21.0, 437.0], [21.1, 437.0], [21.2, 437.0], [21.3, 437.0], [21.4, 438.0], [21.5, 439.0], [21.6, 439.0], [21.7, 439.0], [21.8, 440.0], [21.9, 440.0], [22.0, 441.0], [22.1, 441.0], [22.2, 442.0], [22.3, 442.0], [22.4, 442.0], [22.5, 443.0], [22.6, 443.0], [22.7, 444.0], [22.8, 444.0], [22.9, 445.0], [23.0, 445.0], [23.1, 445.0], [23.2, 446.0], [23.3, 446.0], [23.4, 446.0], [23.5, 447.0], [23.6, 447.0], [23.7, 448.0], [23.8, 448.0], [23.9, 448.0], [24.0, 448.0], [24.1, 449.0], [24.2, 450.0], [24.3, 450.0], [24.4, 450.0], [24.5, 450.0], [24.6, 450.0], [24.7, 451.0], [24.8, 451.0], [24.9, 452.0], [25.0, 452.0], [25.1, 452.0], [25.2, 452.0], [25.3, 453.0], [25.4, 453.0], [25.5, 454.0], [25.6, 454.0], [25.7, 454.0], [25.8, 455.0], [25.9, 455.0], [26.0, 455.0], [26.1, 456.0], [26.2, 456.0], [26.3, 456.0], [26.4, 457.0], [26.5, 457.0], [26.6, 457.0], [26.7, 458.0], [26.8, 458.0], [26.9, 458.0], [27.0, 459.0], [27.1, 459.0], [27.2, 459.0], [27.3, 460.0], [27.4, 460.0], [27.5, 460.0], [27.6, 461.0], [27.7, 461.0], [27.8, 461.0], [27.9, 461.0], [28.0, 462.0], [28.1, 462.0], [28.2, 462.0], [28.3, 463.0], [28.4, 463.0], [28.5, 464.0], [28.6, 464.0], [28.7, 464.0], [28.8, 464.0], [28.9, 465.0], [29.0, 465.0], [29.1, 466.0], [29.2, 466.0], [29.3, 466.0], [29.4, 467.0], [29.5, 467.0], [29.6, 467.0], [29.7, 468.0], [29.8, 468.0], [29.9, 468.0], [30.0, 468.0], [30.1, 469.0], [30.2, 469.0], [30.3, 469.0], [30.4, 470.0], [30.5, 470.0], [30.6, 470.0], [30.7, 471.0], [30.8, 471.0], [30.9, 471.0], [31.0, 471.0], [31.1, 471.0], [31.2, 472.0], [31.3, 472.0], [31.4, 473.0], [31.5, 473.0], [31.6, 474.0], [31.7, 474.0], [31.8, 474.0], [31.9, 475.0], [32.0, 475.0], [32.1, 476.0], [32.2, 476.0], [32.3, 476.0], [32.4, 476.0], [32.5, 477.0], [32.6, 477.0], [32.7, 478.0], [32.8, 478.0], [32.9, 478.0], [33.0, 479.0], [33.1, 479.0], [33.2, 479.0], [33.3, 479.0], [33.4, 480.0], [33.5, 480.0], [33.6, 480.0], [33.7, 481.0], [33.8, 481.0], [33.9, 482.0], [34.0, 482.0], [34.1, 483.0], [34.2, 483.0], [34.3, 483.0], [34.4, 484.0], [34.5, 484.0], [34.6, 485.0], [34.7, 485.0], [34.8, 485.0], [34.9, 486.0], [35.0, 486.0], [35.1, 486.0], [35.2, 487.0], [35.3, 487.0], [35.4, 487.0], [35.5, 488.0], [35.6, 489.0], [35.7, 489.0], [35.8, 489.0], [35.9, 489.0], [36.0, 490.0], [36.1, 490.0], [36.2, 490.0], [36.3, 491.0], [36.4, 491.0], [36.5, 492.0], [36.6, 492.0], [36.7, 493.0], [36.8, 493.0], [36.9, 493.0], [37.0, 494.0], [37.1, 494.0], [37.2, 495.0], [37.3, 495.0], [37.4, 495.0], [37.5, 496.0], [37.6, 496.0], [37.7, 497.0], [37.8, 497.0], [37.9, 498.0], [38.0, 498.0], [38.1, 499.0], [38.2, 499.0], [38.3, 499.0], [38.4, 500.0], [38.5, 500.0], [38.6, 501.0], [38.7, 501.0], [38.8, 502.0], [38.9, 502.0], [39.0, 502.0], [39.1, 503.0], [39.2, 503.0], [39.3, 504.0], [39.4, 504.0], [39.5, 504.0], [39.6, 505.0], [39.7, 505.0], [39.8, 506.0], [39.9, 506.0], [40.0, 507.0], [40.1, 507.0], [40.2, 507.0], [40.3, 508.0], [40.4, 508.0], [40.5, 509.0], [40.6, 509.0], [40.7, 509.0], [40.8, 510.0], [40.9, 510.0], [41.0, 511.0], [41.1, 511.0], [41.2, 511.0], [41.3, 512.0], [41.4, 512.0], [41.5, 513.0], [41.6, 513.0], [41.7, 513.0], [41.8, 514.0], [41.9, 514.0], [42.0, 515.0], [42.1, 515.0], [42.2, 515.0], [42.3, 516.0], [42.4, 516.0], [42.5, 517.0], [42.6, 517.0], [42.7, 517.0], [42.8, 518.0], [42.9, 518.0], [43.0, 519.0], [43.1, 519.0], [43.2, 520.0], [43.3, 520.0], [43.4, 521.0], [43.5, 521.0], [43.6, 522.0], [43.7, 522.0], [43.8, 522.0], [43.9, 523.0], [44.0, 524.0], [44.1, 524.0], [44.2, 524.0], [44.3, 525.0], [44.4, 525.0], [44.5, 525.0], [44.6, 526.0], [44.7, 526.0], [44.8, 527.0], [44.9, 527.0], [45.0, 528.0], [45.1, 528.0], [45.2, 529.0], [45.3, 529.0], [45.4, 530.0], [45.5, 530.0], [45.6, 530.0], [45.7, 531.0], [45.8, 531.0], [45.9, 532.0], [46.0, 532.0], [46.1, 532.0], [46.2, 533.0], [46.3, 533.0], [46.4, 534.0], [46.5, 534.0], [46.6, 534.0], [46.7, 535.0], [46.8, 535.0], [46.9, 536.0], [47.0, 536.0], [47.1, 537.0], [47.2, 537.0], [47.3, 537.0], [47.4, 538.0], [47.5, 538.0], [47.6, 539.0], [47.7, 539.0], [47.8, 539.0], [47.9, 540.0], [48.0, 540.0], [48.1, 540.0], [48.2, 541.0], [48.3, 541.0], [48.4, 541.0], [48.5, 541.0], [48.6, 542.0], [48.7, 542.0], [48.8, 543.0], [48.9, 543.0], [49.0, 544.0], [49.1, 544.0], [49.2, 544.0], [49.3, 545.0], [49.4, 545.0], [49.5, 545.0], [49.6, 546.0], [49.7, 546.0], [49.8, 547.0], [49.9, 547.0], [50.0, 548.0], [50.1, 548.0], [50.2, 548.0], [50.3, 549.0], [50.4, 549.0], [50.5, 549.0], [50.6, 550.0], [50.7, 550.0], [50.8, 551.0], [50.9, 551.0], [51.0, 551.0], [51.1, 552.0], [51.2, 552.0], [51.3, 552.0], [51.4, 553.0], [51.5, 553.0], [51.6, 554.0], [51.7, 554.0], [51.8, 554.0], [51.9, 555.0], [52.0, 555.0], [52.1, 556.0], [52.2, 556.0], [52.3, 556.0], [52.4, 556.0], [52.5, 557.0], [52.6, 557.0], [52.7, 558.0], [52.8, 558.0], [52.9, 558.0], [53.0, 559.0], [53.1, 559.0], [53.2, 560.0], [53.3, 560.0], [53.4, 560.0], [53.5, 561.0], [53.6, 561.0], [53.7, 562.0], [53.8, 562.0], [53.9, 562.0], [54.0, 563.0], [54.1, 563.0], [54.2, 564.0], [54.3, 564.0], [54.4, 564.0], [54.5, 565.0], [54.6, 565.0], [54.7, 565.0], [54.8, 566.0], [54.9, 566.0], [55.0, 567.0], [55.1, 567.0], [55.2, 567.0], [55.3, 568.0], [55.4, 568.0], [55.5, 568.0], [55.6, 569.0], [55.7, 569.0], [55.8, 570.0], [55.9, 570.0], [56.0, 570.0], [56.1, 570.0], [56.2, 571.0], [56.3, 571.0], [56.4, 571.0], [56.5, 572.0], [56.6, 572.0], [56.7, 572.0], [56.8, 573.0], [56.9, 573.0], [57.0, 573.0], [57.1, 574.0], [57.2, 574.0], [57.3, 574.0], [57.4, 575.0], [57.5, 575.0], [57.6, 575.0], [57.7, 575.0], [57.8, 576.0], [57.9, 576.0], [58.0, 576.0], [58.1, 576.0], [58.2, 577.0], [58.3, 577.0], [58.4, 577.0], [58.5, 578.0], [58.6, 578.0], [58.7, 578.0], [58.8, 579.0], [58.9, 579.0], [59.0, 579.0], [59.1, 579.0], [59.2, 580.0], [59.3, 580.0], [59.4, 580.0], [59.5, 580.0], [59.6, 581.0], [59.7, 581.0], [59.8, 581.0], [59.9, 581.0], [60.0, 582.0], [60.1, 582.0], [60.2, 583.0], [60.3, 583.0], [60.4, 583.0], [60.5, 583.0], [60.6, 584.0], [60.7, 584.0], [60.8, 584.0], [60.9, 585.0], [61.0, 585.0], [61.1, 585.0], [61.2, 585.0], [61.3, 586.0], [61.4, 586.0], [61.5, 587.0], [61.6, 587.0], [61.7, 587.0], [61.8, 588.0], [61.9, 588.0], [62.0, 589.0], [62.1, 589.0], [62.2, 589.0], [62.3, 589.0], [62.4, 590.0], [62.5, 590.0], [62.6, 590.0], [62.7, 591.0], [62.8, 591.0], [62.9, 591.0], [63.0, 591.0], [63.1, 592.0], [63.2, 592.0], [63.3, 592.0], [63.4, 592.0], [63.5, 593.0], [63.6, 593.0], [63.7, 593.0], [63.8, 594.0], [63.9, 594.0], [64.0, 595.0], [64.1, 595.0], [64.2, 595.0], [64.3, 595.0], [64.4, 596.0], [64.5, 596.0], [64.6, 596.0], [64.7, 597.0], [64.8, 597.0], [64.9, 597.0], [65.0, 598.0], [65.1, 598.0], [65.2, 598.0], [65.3, 598.0], [65.4, 599.0], [65.5, 599.0], [65.6, 599.0], [65.7, 599.0], [65.8, 600.0], [65.9, 600.0], [66.0, 600.0], [66.1, 600.0], [66.2, 601.0], [66.3, 601.0], [66.4, 601.0], [66.5, 601.0], [66.6, 602.0], [66.7, 602.0], [66.8, 602.0], [66.9, 602.0], [67.0, 603.0], [67.1, 603.0], [67.2, 603.0], [67.3, 603.0], [67.4, 604.0], [67.5, 604.0], [67.6, 604.0], [67.7, 604.0], [67.8, 605.0], [67.9, 605.0], [68.0, 605.0], [68.1, 605.0], [68.2, 606.0], [68.3, 606.0], [68.4, 606.0], [68.5, 606.0], [68.6, 606.0], [68.7, 607.0], [68.8, 607.0], [68.9, 607.0], [69.0, 608.0], [69.1, 608.0], [69.2, 608.0], [69.3, 608.0], [69.4, 609.0], [69.5, 609.0], [69.6, 609.0], [69.7, 610.0], [69.8, 610.0], [69.9, 610.0], [70.0, 610.0], [70.1, 611.0], [70.2, 611.0], [70.3, 612.0], [70.4, 612.0], [70.5, 612.0], [70.6, 612.0], [70.7, 613.0], [70.8, 613.0], [70.9, 613.0], [71.0, 614.0], [71.1, 614.0], [71.2, 614.0], [71.3, 614.0], [71.4, 615.0], [71.5, 615.0], [71.6, 615.0], [71.7, 616.0], [71.8, 616.0], [71.9, 617.0], [72.0, 617.0], [72.1, 617.0], [72.2, 618.0], [72.3, 618.0], [72.4, 618.0], [72.5, 619.0], [72.6, 619.0], [72.7, 619.0], [72.8, 620.0], [72.9, 620.0], [73.0, 620.0], [73.1, 621.0], [73.2, 621.0], [73.3, 621.0], [73.4, 621.0], [73.5, 622.0], [73.6, 622.0], [73.7, 622.0], [73.8, 623.0], [73.9, 623.0], [74.0, 624.0], [74.1, 624.0], [74.2, 624.0], [74.3, 625.0], [74.4, 625.0], [74.5, 625.0], [74.6, 626.0], [74.7, 626.0], [74.8, 626.0], [74.9, 627.0], [75.0, 627.0], [75.1, 628.0], [75.2, 628.0], [75.3, 628.0], [75.4, 629.0], [75.5, 629.0], [75.6, 630.0], [75.7, 630.0], [75.8, 630.0], [75.9, 631.0], [76.0, 631.0], [76.1, 632.0], [76.2, 632.0], [76.3, 632.0], [76.4, 633.0], [76.5, 633.0], [76.6, 633.0], [76.7, 634.0], [76.8, 634.0], [76.9, 634.0], [77.0, 634.0], [77.1, 635.0], [77.2, 635.0], [77.3, 636.0], [77.4, 636.0], [77.5, 637.0], [77.6, 637.0], [77.7, 637.0], [77.8, 638.0], [77.9, 638.0], [78.0, 639.0], [78.1, 639.0], [78.2, 639.0], [78.3, 640.0], [78.4, 640.0], [78.5, 640.0], [78.6, 641.0], [78.7, 641.0], [78.8, 641.0], [78.9, 642.0], [79.0, 642.0], [79.1, 642.0], [79.2, 643.0], [79.3, 643.0], [79.4, 643.0], [79.5, 644.0], [79.6, 644.0], [79.7, 645.0], [79.8, 645.0], [79.9, 645.0], [80.0, 646.0], [80.1, 646.0], [80.2, 647.0], [80.3, 647.0], [80.4, 648.0], [80.5, 648.0], [80.6, 649.0], [80.7, 649.0], [80.8, 649.0], [80.9, 650.0], [81.0, 651.0], [81.1, 651.0], [81.2, 651.0], [81.3, 652.0], [81.4, 652.0], [81.5, 653.0], [81.6, 653.0], [81.7, 653.0], [81.8, 654.0], [81.9, 654.0], [82.0, 655.0], [82.1, 655.0], [82.2, 656.0], [82.3, 656.0], [82.4, 656.0], [82.5, 657.0], [82.6, 657.0], [82.7, 658.0], [82.8, 659.0], [82.9, 659.0], [83.0, 660.0], [83.1, 660.0], [83.2, 661.0], [83.3, 662.0], [83.4, 662.0], [83.5, 663.0], [83.6, 663.0], [83.7, 664.0], [83.8, 665.0], [83.9, 665.0], [84.0, 666.0], [84.1, 666.0], [84.2, 667.0], [84.3, 667.0], [84.4, 668.0], [84.5, 668.0], [84.6, 669.0], [84.7, 669.0], [84.8, 670.0], [84.9, 670.0], [85.0, 671.0], [85.1, 671.0], [85.2, 672.0], [85.3, 672.0], [85.4, 673.0], [85.5, 673.0], [85.6, 674.0], [85.7, 674.0], [85.8, 675.0], [85.9, 675.0], [86.0, 676.0], [86.1, 677.0], [86.2, 677.0], [86.3, 678.0], [86.4, 679.0], [86.5, 680.0], [86.6, 680.0], [86.7, 681.0], [86.8, 681.0], [86.9, 682.0], [87.0, 683.0], [87.1, 683.0], [87.2, 684.0], [87.3, 685.0], [87.4, 685.0], [87.5, 686.0], [87.6, 686.0], [87.7, 687.0], [87.8, 688.0], [87.9, 688.0], [88.0, 689.0], [88.1, 689.0], [88.2, 690.0], [88.3, 690.0], [88.4, 691.0], [88.5, 691.0], [88.6, 691.0], [88.7, 692.0], [88.8, 692.0], [88.9, 693.0], [89.0, 693.0], [89.1, 694.0], [89.2, 694.0], [89.3, 695.0], [89.4, 695.0], [89.5, 696.0], [89.6, 696.0], [89.7, 697.0], [89.8, 698.0], [89.9, 698.0], [90.0, 699.0], [90.1, 700.0], [90.2, 700.0], [90.3, 701.0], [90.4, 702.0], [90.5, 703.0], [90.6, 704.0], [90.7, 705.0], [90.8, 706.0], [90.9, 706.0], [91.0, 707.0], [91.1, 708.0], [91.2, 710.0], [91.3, 711.0], [91.4, 712.0], [91.5, 713.0], [91.6, 714.0], [91.7, 715.0], [91.8, 716.0], [91.9, 717.0], [92.0, 719.0], [92.1, 720.0], [92.2, 720.0], [92.3, 721.0], [92.4, 722.0], [92.5, 723.0], [92.6, 724.0], [92.7, 725.0], [92.8, 727.0], [92.9, 728.0], [93.0, 729.0], [93.1, 731.0], [93.2, 733.0], [93.3, 734.0], [93.4, 735.0], [93.5, 736.0], [93.6, 738.0], [93.7, 740.0], [93.8, 741.0], [93.9, 742.0], [94.0, 744.0], [94.1, 745.0], [94.2, 747.0], [94.3, 749.0], [94.4, 751.0], [94.5, 754.0], [94.6, 755.0], [94.7, 757.0], [94.8, 758.0], [94.9, 759.0], [95.0, 761.0], [95.1, 762.0], [95.2, 763.0], [95.3, 765.0], [95.4, 767.0], [95.5, 769.0], [95.6, 771.0], [95.7, 773.0], [95.8, 775.0], [95.9, 777.0], [96.0, 778.0], [96.1, 782.0], [96.2, 784.0], [96.3, 786.0], [96.4, 790.0], [96.5, 793.0], [96.6, 795.0], [96.7, 798.0], [96.8, 799.0], [96.9, 801.0], [97.0, 803.0], [97.1, 806.0], [97.2, 809.0], [97.3, 811.0], [97.4, 813.0], [97.5, 814.0], [97.6, 815.0], [97.7, 817.0], [97.8, 820.0], [97.9, 822.0], [98.0, 825.0], [98.1, 828.0], [98.2, 832.0], [98.3, 835.0], [98.4, 841.0], [98.5, 845.0], [98.6, 847.0], [98.7, 852.0], [98.8, 857.0], [98.9, 864.0], [99.0, 871.0], [99.1, 879.0], [99.2, 882.0], [99.3, 885.0], [99.4, 891.0], [99.5, 897.0], [99.6, 913.0], [99.7, 941.0], [99.8, 977.0], [99.9, 1068.0], [100.0, 1987.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2899.0, "series": [{"data": [[0.0, 15.0], [600.0, 2568.0], [700.0, 714.0], [200.0, 115.0], [800.0, 282.0], [900.0, 31.0], [1000.0, 11.0], [1100.0, 3.0], [300.0, 1093.0], [1200.0, 2.0], [1300.0, 2.0], [100.0, 62.0], [400.0, 2759.0], [1700.0, 1.0], [1900.0, 1.0], [500.0, 2899.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1900.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6487.0, "series": [{"data": [[0.0, 4069.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6487.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 2.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 27.35685483870967, "minX": 1.7968356E12, "maxY": 49.9556640624998, "series": [{"data": [[1.79683572E12, 49.75293403480372], [1.79683566E12, 49.9556640624998], [1.7968356E12, 27.35685483870967]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683572E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 149.15384615384616, "minX": 2.0, "maxY": 868.3571428571429, "series": [{"data": [[32.0, 465.14285714285717], [33.0, 339.2], [2.0, 471.0], [34.0, 347.8636363636363], [35.0, 321.5238095238096], [36.0, 312.04347826086956], [37.0, 345.2], [38.0, 453.2857142857143], [39.0, 563.421052631579], [40.0, 530.5454545454546], [41.0, 390.9090909090908], [42.0, 382.4545454545454], [43.0, 423.30769230769226], [44.0, 537.5], [45.0, 725.1], [46.0, 759.9166666666666], [47.0, 868.2727272727273], [48.0, 868.3571428571429], [49.0, 724.6111111111112], [3.0, 476.0], [50.0, 554.1124409132032], [4.0, 474.0], [5.0, 466.0], [6.0, 477.0], [8.0, 507.0], [9.0, 217.47058823529412], [10.0, 149.15384615384616], [11.0, 205.14285714285714], [12.0, 314.08333333333337], [13.0, 181.4666666666667], [14.0, 262.8], [15.0, 223.38461538461536], [16.0, 263.2307692307692], [17.0, 240.84615384615387], [18.0, 373.6], [19.0, 385.076923076923], [20.0, 261.7692307692307], [21.0, 333.53846153846155], [22.0, 270.73684210526324], [23.0, 348.52941176470586], [24.0, 278.77777777777777], [25.0, 426.6363636363636], [26.0, 626.0833333333335], [27.0, 490.16666666666663], [28.0, 451.90000000000003], [29.0, 423.9166666666667], [30.0, 289.0], [31.0, 387.22222222222223]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.79910967986359, 545.4007387762829]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1471.4666666666667, "minX": 1.7968356E12, "maxY": 23616.016666666666, "series": [{"data": [[1.79683572E12, 22794.966666666667], [1.79683566E12, 23616.016666666666], [1.7968356E12, 2287.9]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683572E12, 14661.266666666666], [1.79683566E12, 15189.333333333334], [1.7968356E12, 1471.4666666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683572E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 344.897177419355, "minX": 1.7968356E12, "maxY": 583.6759765625013, "series": [{"data": [[1.79683572E12, 525.8702954269544], [1.79683566E12, 583.6759765625013], [1.7968356E12, 344.897177419355]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683572E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 344.83266129032245, "minX": 1.7968356E12, "maxY": 583.656250000001, "series": [{"data": [[1.79683572E12, 525.860582760017], [1.79683566E12, 583.656250000001], [1.7968356E12, 344.83266129032245]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683572E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.6533791987049763, "minX": 1.7968356E12, "maxY": 24.449596774193555, "series": [{"data": [[1.79683572E12, 0.6533791987049763], [1.79683566E12, 4.067773437499999], [1.7968356E12, 24.449596774193555]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683572E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 37.0, "minX": 1.7968356E12, "maxY": 1987.0, "series": [{"data": [[1.79683572E12, 823.0], [1.79683566E12, 1387.0], [1.7968356E12, 1987.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683572E12, 641.0], [1.79683566E12, 757.0], [1.7968356E12, 543.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683572E12, 731.5699999999997], [1.79683566E12, 896.0], [1.7968356E12, 745.4499999999996]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683572E12, 670.0], [1.79683566E12, 814.0], [1.7968356E12, 591.7499999999999]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683572E12, 322.0], [1.79683566E12, 316.0], [1.7968356E12, 37.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683572E12, 521.0], [1.79683566E12, 589.0], [1.7968356E12, 321.5]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683572E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 199.0, "minX": 2.0, "maxY": 793.5, "series": [{"data": [[2.0, 393.5], [50.0, 793.5], [55.0, 296.0], [57.0, 199.0], [59.0, 778.0], [66.0, 688.0], [64.0, 476.0], [65.0, 742.0], [71.0, 718.0], [70.0, 656.0], [74.0, 663.0], [75.0, 676.5], [72.0, 564.5], [73.0, 667.0], [78.0, 649.0], [77.0, 634.5], [76.0, 681.0], [79.0, 611.5], [81.0, 603.0], [80.0, 619.5], [82.0, 595.0], [83.0, 588.0], [86.0, 574.0], [87.0, 599.0], [84.0, 586.5], [85.0, 465.0], [90.0, 502.0], [89.0, 564.0], [91.0, 554.5], [88.0, 582.5], [95.0, 487.5], [94.0, 483.0], [92.0, 557.0], [93.0, 519.0], [99.0, 554.5], [98.0, 536.0], [100.0, 508.0], [101.0, 510.5], [102.0, 482.5], [103.0, 479.0], [105.0, 497.0], [106.0, 473.0], [104.0, 496.5], [109.0, 451.0], [111.0, 448.0], [110.0, 463.0], [113.0, 456.0], [115.0, 422.0], [114.0, 450.0], [112.0, 426.0], [119.0, 439.5], [117.0, 420.0], [116.0, 421.0], [118.0, 476.5], [120.0, 422.0], [127.0, 430.0], [125.0, 372.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 127.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 199.0, "minX": 2.0, "maxY": 793.5, "series": [{"data": [[2.0, 389.5], [50.0, 793.5], [55.0, 296.0], [57.0, 199.0], [59.0, 778.0], [66.0, 688.0], [64.0, 476.0], [65.0, 742.0], [71.0, 718.0], [70.0, 656.0], [74.0, 663.0], [75.0, 676.5], [72.0, 564.5], [73.0, 667.0], [78.0, 649.0], [77.0, 634.5], [76.0, 681.0], [79.0, 611.5], [81.0, 603.0], [80.0, 619.5], [82.0, 595.0], [83.0, 588.0], [86.0, 574.0], [87.0, 599.0], [84.0, 586.5], [85.0, 465.0], [90.0, 502.0], [89.0, 564.0], [91.0, 554.0], [88.0, 582.5], [95.0, 487.5], [94.0, 483.0], [92.0, 557.0], [93.0, 519.0], [99.0, 554.5], [98.0, 535.5], [100.0, 508.0], [101.0, 510.5], [102.0, 482.5], [103.0, 479.0], [105.0, 497.0], [106.0, 473.0], [104.0, 496.5], [109.0, 451.0], [111.0, 448.0], [110.0, 463.0], [113.0, 456.0], [115.0, 422.0], [114.0, 450.0], [112.0, 426.0], [119.0, 439.5], [117.0, 420.0], [116.0, 421.0], [118.0, 476.5], [120.0, 422.0], [127.0, 430.0], [125.0, 372.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 127.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 8.983333333333333, "minX": 1.7968356E12, "maxY": 85.45, "series": [{"data": [[1.79683572E12, 81.53333333333333], [1.79683566E12, 85.45], [1.7968356E12, 8.983333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683572E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 8.266666666666667, "minX": 1.7968356E12, "maxY": 85.33333333333333, "series": [{"data": [[1.79683572E12, 82.36666666666666], [1.79683566E12, 85.33333333333333], [1.7968356E12, 8.266666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683572E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 8.266666666666667, "minX": 1.7968356E12, "maxY": 85.33333333333333, "series": [{"data": [[1.79683572E12, 82.36666666666666], [1.79683566E12, 85.33333333333333], [1.7968356E12, 8.266666666666667]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683572E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 8.266666666666667, "minX": 1.7968356E12, "maxY": 85.33333333333333, "series": [{"data": [[1.79683572E12, 82.36666666666666], [1.79683566E12, 85.33333333333333], [1.7968356E12, 8.266666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683572E12, "title": "Total Transactions Per Second"}},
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

