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
        data: {"result": {"minY": 52.0, "minX": 0.0, "maxY": 1411.0, "series": [{"data": [[0.0, 52.0], [0.1, 73.0], [0.2, 95.0], [0.3, 110.0], [0.4, 127.0], [0.5, 141.0], [0.6, 146.0], [0.7, 154.0], [0.8, 161.0], [0.9, 170.0], [1.0, 176.0], [1.1, 186.0], [1.2, 193.0], [1.3, 202.0], [1.4, 210.0], [1.5, 221.0], [1.6, 228.0], [1.7, 240.0], [1.8, 258.0], [1.9, 268.0], [2.0, 280.0], [2.1, 296.0], [2.2, 301.0], [2.3, 310.0], [2.4, 318.0], [2.5, 323.0], [2.6, 329.0], [2.7, 332.0], [2.8, 335.0], [2.9, 336.0], [3.0, 339.0], [3.1, 341.0], [3.2, 342.0], [3.3, 344.0], [3.4, 345.0], [3.5, 347.0], [3.6, 349.0], [3.7, 350.0], [3.8, 352.0], [3.9, 354.0], [4.0, 356.0], [4.1, 359.0], [4.2, 360.0], [4.3, 362.0], [4.4, 364.0], [4.5, 365.0], [4.6, 367.0], [4.7, 369.0], [4.8, 370.0], [4.9, 371.0], [5.0, 372.0], [5.1, 373.0], [5.2, 374.0], [5.3, 375.0], [5.4, 376.0], [5.5, 377.0], [5.6, 379.0], [5.7, 380.0], [5.8, 381.0], [5.9, 382.0], [6.0, 383.0], [6.1, 384.0], [6.2, 385.0], [6.3, 386.0], [6.4, 387.0], [6.5, 388.0], [6.6, 389.0], [6.7, 390.0], [6.8, 390.0], [6.9, 391.0], [7.0, 392.0], [7.1, 392.0], [7.2, 393.0], [7.3, 394.0], [7.4, 395.0], [7.5, 396.0], [7.6, 397.0], [7.7, 397.0], [7.8, 398.0], [7.9, 400.0], [8.0, 401.0], [8.1, 401.0], [8.2, 403.0], [8.3, 403.0], [8.4, 404.0], [8.5, 405.0], [8.6, 405.0], [8.7, 405.0], [8.8, 406.0], [8.9, 407.0], [9.0, 407.0], [9.1, 408.0], [9.2, 408.0], [9.3, 409.0], [9.4, 410.0], [9.5, 410.0], [9.6, 410.0], [9.7, 411.0], [9.8, 411.0], [9.9, 412.0], [10.0, 412.0], [10.1, 413.0], [10.2, 413.0], [10.3, 414.0], [10.4, 414.0], [10.5, 415.0], [10.6, 415.0], [10.7, 416.0], [10.8, 416.0], [10.9, 417.0], [11.0, 417.0], [11.1, 417.0], [11.2, 418.0], [11.3, 418.0], [11.4, 419.0], [11.5, 419.0], [11.6, 420.0], [11.7, 420.0], [11.8, 421.0], [11.9, 421.0], [12.0, 421.0], [12.1, 422.0], [12.2, 422.0], [12.3, 423.0], [12.4, 423.0], [12.5, 423.0], [12.6, 424.0], [12.7, 424.0], [12.8, 424.0], [12.9, 425.0], [13.0, 425.0], [13.1, 425.0], [13.2, 425.0], [13.3, 426.0], [13.4, 426.0], [13.5, 427.0], [13.6, 427.0], [13.7, 428.0], [13.8, 428.0], [13.9, 428.0], [14.0, 429.0], [14.1, 429.0], [14.2, 430.0], [14.3, 431.0], [14.4, 431.0], [14.5, 431.0], [14.6, 432.0], [14.7, 432.0], [14.8, 433.0], [14.9, 433.0], [15.0, 433.0], [15.1, 434.0], [15.2, 434.0], [15.3, 434.0], [15.4, 435.0], [15.5, 436.0], [15.6, 436.0], [15.7, 437.0], [15.8, 437.0], [15.9, 437.0], [16.0, 438.0], [16.1, 438.0], [16.2, 438.0], [16.3, 439.0], [16.4, 439.0], [16.5, 440.0], [16.6, 440.0], [16.7, 440.0], [16.8, 441.0], [16.9, 441.0], [17.0, 442.0], [17.1, 442.0], [17.2, 442.0], [17.3, 443.0], [17.4, 443.0], [17.5, 443.0], [17.6, 444.0], [17.7, 444.0], [17.8, 445.0], [17.9, 445.0], [18.0, 446.0], [18.1, 447.0], [18.2, 447.0], [18.3, 447.0], [18.4, 448.0], [18.5, 448.0], [18.6, 449.0], [18.7, 449.0], [18.8, 449.0], [18.9, 450.0], [19.0, 451.0], [19.1, 451.0], [19.2, 451.0], [19.3, 452.0], [19.4, 452.0], [19.5, 452.0], [19.6, 453.0], [19.7, 453.0], [19.8, 453.0], [19.9, 454.0], [20.0, 454.0], [20.1, 454.0], [20.2, 455.0], [20.3, 455.0], [20.4, 456.0], [20.5, 456.0], [20.6, 456.0], [20.7, 457.0], [20.8, 457.0], [20.9, 457.0], [21.0, 458.0], [21.1, 458.0], [21.2, 459.0], [21.3, 459.0], [21.4, 459.0], [21.5, 460.0], [21.6, 460.0], [21.7, 461.0], [21.8, 461.0], [21.9, 461.0], [22.0, 462.0], [22.1, 462.0], [22.2, 463.0], [22.3, 463.0], [22.4, 463.0], [22.5, 464.0], [22.6, 464.0], [22.7, 464.0], [22.8, 465.0], [22.9, 465.0], [23.0, 465.0], [23.1, 466.0], [23.2, 466.0], [23.3, 466.0], [23.4, 467.0], [23.5, 467.0], [23.6, 467.0], [23.7, 468.0], [23.8, 468.0], [23.9, 468.0], [24.0, 469.0], [24.1, 469.0], [24.2, 470.0], [24.3, 470.0], [24.4, 470.0], [24.5, 471.0], [24.6, 471.0], [24.7, 471.0], [24.8, 472.0], [24.9, 472.0], [25.0, 473.0], [25.1, 473.0], [25.2, 474.0], [25.3, 474.0], [25.4, 475.0], [25.5, 475.0], [25.6, 475.0], [25.7, 476.0], [25.8, 476.0], [25.9, 476.0], [26.0, 477.0], [26.1, 477.0], [26.2, 477.0], [26.3, 478.0], [26.4, 478.0], [26.5, 478.0], [26.6, 479.0], [26.7, 479.0], [26.8, 480.0], [26.9, 480.0], [27.0, 480.0], [27.1, 481.0], [27.2, 481.0], [27.3, 482.0], [27.4, 482.0], [27.5, 483.0], [27.6, 483.0], [27.7, 484.0], [27.8, 484.0], [27.9, 485.0], [28.0, 485.0], [28.1, 485.0], [28.2, 486.0], [28.3, 486.0], [28.4, 487.0], [28.5, 487.0], [28.6, 488.0], [28.7, 488.0], [28.8, 488.0], [28.9, 488.0], [29.0, 489.0], [29.1, 489.0], [29.2, 489.0], [29.3, 490.0], [29.4, 490.0], [29.5, 491.0], [29.6, 492.0], [29.7, 492.0], [29.8, 493.0], [29.9, 493.0], [30.0, 493.0], [30.1, 494.0], [30.2, 494.0], [30.3, 495.0], [30.4, 495.0], [30.5, 495.0], [30.6, 496.0], [30.7, 497.0], [30.8, 498.0], [30.9, 498.0], [31.0, 498.0], [31.1, 499.0], [31.2, 499.0], [31.3, 500.0], [31.4, 500.0], [31.5, 501.0], [31.6, 502.0], [31.7, 502.0], [31.8, 502.0], [31.9, 503.0], [32.0, 504.0], [32.1, 504.0], [32.2, 505.0], [32.3, 505.0], [32.4, 506.0], [32.5, 506.0], [32.6, 507.0], [32.7, 507.0], [32.8, 508.0], [32.9, 508.0], [33.0, 508.0], [33.1, 509.0], [33.2, 510.0], [33.3, 510.0], [33.4, 511.0], [33.5, 511.0], [33.6, 512.0], [33.7, 512.0], [33.8, 513.0], [33.9, 513.0], [34.0, 513.0], [34.1, 514.0], [34.2, 514.0], [34.3, 515.0], [34.4, 515.0], [34.5, 515.0], [34.6, 516.0], [34.7, 516.0], [34.8, 517.0], [34.9, 517.0], [35.0, 518.0], [35.1, 518.0], [35.2, 519.0], [35.3, 519.0], [35.4, 519.0], [35.5, 520.0], [35.6, 520.0], [35.7, 520.0], [35.8, 521.0], [35.9, 522.0], [36.0, 522.0], [36.1, 523.0], [36.2, 523.0], [36.3, 524.0], [36.4, 524.0], [36.5, 525.0], [36.6, 525.0], [36.7, 525.0], [36.8, 526.0], [36.9, 526.0], [37.0, 527.0], [37.1, 527.0], [37.2, 528.0], [37.3, 528.0], [37.4, 529.0], [37.5, 529.0], [37.6, 530.0], [37.7, 530.0], [37.8, 531.0], [37.9, 531.0], [38.0, 532.0], [38.1, 532.0], [38.2, 532.0], [38.3, 533.0], [38.4, 534.0], [38.5, 534.0], [38.6, 535.0], [38.7, 535.0], [38.8, 535.0], [38.9, 536.0], [39.0, 536.0], [39.1, 537.0], [39.2, 537.0], [39.3, 537.0], [39.4, 537.0], [39.5, 538.0], [39.6, 538.0], [39.7, 539.0], [39.8, 539.0], [39.9, 539.0], [40.0, 540.0], [40.1, 540.0], [40.2, 541.0], [40.3, 541.0], [40.4, 542.0], [40.5, 542.0], [40.6, 543.0], [40.7, 543.0], [40.8, 543.0], [40.9, 543.0], [41.0, 544.0], [41.1, 544.0], [41.2, 544.0], [41.3, 545.0], [41.4, 545.0], [41.5, 545.0], [41.6, 546.0], [41.7, 546.0], [41.8, 546.0], [41.9, 547.0], [42.0, 547.0], [42.1, 547.0], [42.2, 547.0], [42.3, 548.0], [42.4, 548.0], [42.5, 549.0], [42.6, 549.0], [42.7, 549.0], [42.8, 550.0], [42.9, 550.0], [43.0, 551.0], [43.1, 551.0], [43.2, 551.0], [43.3, 552.0], [43.4, 552.0], [43.5, 552.0], [43.6, 552.0], [43.7, 553.0], [43.8, 553.0], [43.9, 554.0], [44.0, 554.0], [44.1, 554.0], [44.2, 555.0], [44.3, 555.0], [44.4, 555.0], [44.5, 556.0], [44.6, 556.0], [44.7, 556.0], [44.8, 557.0], [44.9, 557.0], [45.0, 557.0], [45.1, 558.0], [45.2, 558.0], [45.3, 558.0], [45.4, 559.0], [45.5, 559.0], [45.6, 559.0], [45.7, 560.0], [45.8, 560.0], [45.9, 560.0], [46.0, 561.0], [46.1, 561.0], [46.2, 561.0], [46.3, 562.0], [46.4, 562.0], [46.5, 563.0], [46.6, 563.0], [46.7, 563.0], [46.8, 564.0], [46.9, 564.0], [47.0, 564.0], [47.1, 565.0], [47.2, 565.0], [47.3, 566.0], [47.4, 566.0], [47.5, 566.0], [47.6, 567.0], [47.7, 567.0], [47.8, 567.0], [47.9, 568.0], [48.0, 568.0], [48.1, 568.0], [48.2, 569.0], [48.3, 569.0], [48.4, 570.0], [48.5, 570.0], [48.6, 570.0], [48.7, 571.0], [48.8, 571.0], [48.9, 571.0], [49.0, 572.0], [49.1, 572.0], [49.2, 573.0], [49.3, 573.0], [49.4, 573.0], [49.5, 574.0], [49.6, 574.0], [49.7, 574.0], [49.8, 575.0], [49.9, 575.0], [50.0, 575.0], [50.1, 576.0], [50.2, 576.0], [50.3, 577.0], [50.4, 577.0], [50.5, 577.0], [50.6, 578.0], [50.7, 578.0], [50.8, 578.0], [50.9, 579.0], [51.0, 579.0], [51.1, 580.0], [51.2, 580.0], [51.3, 580.0], [51.4, 581.0], [51.5, 581.0], [51.6, 582.0], [51.7, 582.0], [51.8, 582.0], [51.9, 583.0], [52.0, 583.0], [52.1, 584.0], [52.2, 584.0], [52.3, 585.0], [52.4, 585.0], [52.5, 585.0], [52.6, 586.0], [52.7, 586.0], [52.8, 586.0], [52.9, 587.0], [53.0, 588.0], [53.1, 588.0], [53.2, 588.0], [53.3, 588.0], [53.4, 589.0], [53.5, 589.0], [53.6, 590.0], [53.7, 590.0], [53.8, 590.0], [53.9, 591.0], [54.0, 591.0], [54.1, 592.0], [54.2, 592.0], [54.3, 592.0], [54.4, 593.0], [54.5, 593.0], [54.6, 593.0], [54.7, 594.0], [54.8, 594.0], [54.9, 594.0], [55.0, 595.0], [55.1, 595.0], [55.2, 596.0], [55.3, 596.0], [55.4, 596.0], [55.5, 597.0], [55.6, 597.0], [55.7, 597.0], [55.8, 598.0], [55.9, 598.0], [56.0, 598.0], [56.1, 599.0], [56.2, 599.0], [56.3, 599.0], [56.4, 599.0], [56.5, 600.0], [56.6, 600.0], [56.7, 601.0], [56.8, 601.0], [56.9, 601.0], [57.0, 601.0], [57.1, 601.0], [57.2, 602.0], [57.3, 602.0], [57.4, 603.0], [57.5, 603.0], [57.6, 603.0], [57.7, 604.0], [57.8, 604.0], [57.9, 604.0], [58.0, 605.0], [58.1, 605.0], [58.2, 605.0], [58.3, 606.0], [58.4, 606.0], [58.5, 607.0], [58.6, 607.0], [58.7, 607.0], [58.8, 607.0], [58.9, 608.0], [59.0, 608.0], [59.1, 608.0], [59.2, 609.0], [59.3, 609.0], [59.4, 609.0], [59.5, 610.0], [59.6, 610.0], [59.7, 610.0], [59.8, 611.0], [59.9, 611.0], [60.0, 611.0], [60.1, 612.0], [60.2, 612.0], [60.3, 613.0], [60.4, 613.0], [60.5, 613.0], [60.6, 614.0], [60.7, 614.0], [60.8, 615.0], [60.9, 615.0], [61.0, 615.0], [61.1, 616.0], [61.2, 616.0], [61.3, 616.0], [61.4, 617.0], [61.5, 617.0], [61.6, 618.0], [61.7, 618.0], [61.8, 618.0], [61.9, 619.0], [62.0, 619.0], [62.1, 620.0], [62.2, 620.0], [62.3, 621.0], [62.4, 621.0], [62.5, 621.0], [62.6, 622.0], [62.7, 622.0], [62.8, 622.0], [62.9, 623.0], [63.0, 623.0], [63.1, 623.0], [63.2, 624.0], [63.3, 624.0], [63.4, 624.0], [63.5, 625.0], [63.6, 625.0], [63.7, 625.0], [63.8, 625.0], [63.9, 626.0], [64.0, 626.0], [64.1, 626.0], [64.2, 627.0], [64.3, 627.0], [64.4, 628.0], [64.5, 628.0], [64.6, 628.0], [64.7, 629.0], [64.8, 629.0], [64.9, 629.0], [65.0, 630.0], [65.1, 630.0], [65.2, 630.0], [65.3, 630.0], [65.4, 631.0], [65.5, 631.0], [65.6, 632.0], [65.7, 632.0], [65.8, 632.0], [65.9, 632.0], [66.0, 633.0], [66.1, 633.0], [66.2, 634.0], [66.3, 634.0], [66.4, 634.0], [66.5, 634.0], [66.6, 635.0], [66.7, 635.0], [66.8, 635.0], [66.9, 635.0], [67.0, 636.0], [67.1, 636.0], [67.2, 637.0], [67.3, 637.0], [67.4, 638.0], [67.5, 638.0], [67.6, 638.0], [67.7, 639.0], [67.8, 639.0], [67.9, 639.0], [68.0, 640.0], [68.1, 640.0], [68.2, 640.0], [68.3, 641.0], [68.4, 641.0], [68.5, 641.0], [68.6, 642.0], [68.7, 642.0], [68.8, 642.0], [68.9, 643.0], [69.0, 643.0], [69.1, 643.0], [69.2, 644.0], [69.3, 644.0], [69.4, 645.0], [69.5, 645.0], [69.6, 646.0], [69.7, 646.0], [69.8, 647.0], [69.9, 647.0], [70.0, 647.0], [70.1, 648.0], [70.2, 649.0], [70.3, 649.0], [70.4, 649.0], [70.5, 650.0], [70.6, 650.0], [70.7, 650.0], [70.8, 651.0], [70.9, 651.0], [71.0, 652.0], [71.1, 652.0], [71.2, 652.0], [71.3, 653.0], [71.4, 653.0], [71.5, 654.0], [71.6, 654.0], [71.7, 654.0], [71.8, 655.0], [71.9, 655.0], [72.0, 656.0], [72.1, 657.0], [72.2, 657.0], [72.3, 657.0], [72.4, 658.0], [72.5, 658.0], [72.6, 658.0], [72.7, 659.0], [72.8, 659.0], [72.9, 660.0], [73.0, 660.0], [73.1, 660.0], [73.2, 661.0], [73.3, 661.0], [73.4, 662.0], [73.5, 662.0], [73.6, 663.0], [73.7, 663.0], [73.8, 663.0], [73.9, 664.0], [74.0, 664.0], [74.1, 664.0], [74.2, 665.0], [74.3, 665.0], [74.4, 666.0], [74.5, 666.0], [74.6, 667.0], [74.7, 667.0], [74.8, 667.0], [74.9, 668.0], [75.0, 669.0], [75.1, 669.0], [75.2, 670.0], [75.3, 670.0], [75.4, 671.0], [75.5, 671.0], [75.6, 672.0], [75.7, 672.0], [75.8, 673.0], [75.9, 673.0], [76.0, 674.0], [76.1, 674.0], [76.2, 674.0], [76.3, 675.0], [76.4, 675.0], [76.5, 676.0], [76.6, 676.0], [76.7, 676.0], [76.8, 677.0], [76.9, 677.0], [77.0, 678.0], [77.1, 679.0], [77.2, 679.0], [77.3, 680.0], [77.4, 680.0], [77.5, 681.0], [77.6, 681.0], [77.7, 682.0], [77.8, 682.0], [77.9, 682.0], [78.0, 683.0], [78.1, 684.0], [78.2, 684.0], [78.3, 685.0], [78.4, 685.0], [78.5, 686.0], [78.6, 686.0], [78.7, 686.0], [78.8, 687.0], [78.9, 687.0], [79.0, 688.0], [79.1, 688.0], [79.2, 689.0], [79.3, 689.0], [79.4, 690.0], [79.5, 690.0], [79.6, 691.0], [79.7, 691.0], [79.8, 692.0], [79.9, 692.0], [80.0, 693.0], [80.1, 693.0], [80.2, 694.0], [80.3, 694.0], [80.4, 695.0], [80.5, 696.0], [80.6, 696.0], [80.7, 697.0], [80.8, 697.0], [80.9, 697.0], [81.0, 698.0], [81.1, 698.0], [81.2, 698.0], [81.3, 699.0], [81.4, 699.0], [81.5, 700.0], [81.6, 700.0], [81.7, 701.0], [81.8, 701.0], [81.9, 702.0], [82.0, 702.0], [82.1, 703.0], [82.2, 704.0], [82.3, 704.0], [82.4, 705.0], [82.5, 705.0], [82.6, 706.0], [82.7, 706.0], [82.8, 707.0], [82.9, 707.0], [83.0, 708.0], [83.1, 708.0], [83.2, 709.0], [83.3, 710.0], [83.4, 711.0], [83.5, 711.0], [83.6, 712.0], [83.7, 713.0], [83.8, 714.0], [83.9, 715.0], [84.0, 715.0], [84.1, 716.0], [84.2, 716.0], [84.3, 717.0], [84.4, 718.0], [84.5, 719.0], [84.6, 719.0], [84.7, 719.0], [84.8, 720.0], [84.9, 720.0], [85.0, 721.0], [85.1, 722.0], [85.2, 722.0], [85.3, 723.0], [85.4, 724.0], [85.5, 725.0], [85.6, 726.0], [85.7, 726.0], [85.8, 726.0], [85.9, 727.0], [86.0, 728.0], [86.1, 728.0], [86.2, 729.0], [86.3, 730.0], [86.4, 730.0], [86.5, 732.0], [86.6, 733.0], [86.7, 733.0], [86.8, 734.0], [86.9, 735.0], [87.0, 736.0], [87.1, 737.0], [87.2, 738.0], [87.3, 738.0], [87.4, 740.0], [87.5, 740.0], [87.6, 741.0], [87.7, 741.0], [87.8, 742.0], [87.9, 743.0], [88.0, 743.0], [88.1, 744.0], [88.2, 745.0], [88.3, 746.0], [88.4, 746.0], [88.5, 747.0], [88.6, 747.0], [88.7, 748.0], [88.8, 748.0], [88.9, 749.0], [89.0, 750.0], [89.1, 750.0], [89.2, 751.0], [89.3, 751.0], [89.4, 752.0], [89.5, 753.0], [89.6, 753.0], [89.7, 754.0], [89.8, 755.0], [89.9, 756.0], [90.0, 756.0], [90.1, 757.0], [90.2, 757.0], [90.3, 758.0], [90.4, 759.0], [90.5, 759.0], [90.6, 760.0], [90.7, 760.0], [90.8, 761.0], [90.9, 761.0], [91.0, 762.0], [91.1, 763.0], [91.2, 764.0], [91.3, 764.0], [91.4, 765.0], [91.5, 766.0], [91.6, 767.0], [91.7, 768.0], [91.8, 769.0], [91.9, 770.0], [92.0, 771.0], [92.1, 772.0], [92.2, 773.0], [92.3, 774.0], [92.4, 775.0], [92.5, 776.0], [92.6, 778.0], [92.7, 779.0], [92.8, 781.0], [92.9, 782.0], [93.0, 783.0], [93.1, 784.0], [93.2, 785.0], [93.3, 786.0], [93.4, 787.0], [93.5, 788.0], [93.6, 789.0], [93.7, 790.0], [93.8, 791.0], [93.9, 791.0], [94.0, 792.0], [94.1, 793.0], [94.2, 795.0], [94.3, 795.0], [94.4, 796.0], [94.5, 797.0], [94.6, 798.0], [94.7, 800.0], [94.8, 801.0], [94.9, 802.0], [95.0, 805.0], [95.1, 807.0], [95.2, 808.0], [95.3, 809.0], [95.4, 811.0], [95.5, 812.0], [95.6, 814.0], [95.7, 816.0], [95.8, 818.0], [95.9, 819.0], [96.0, 822.0], [96.1, 824.0], [96.2, 825.0], [96.3, 826.0], [96.4, 829.0], [96.5, 833.0], [96.6, 836.0], [96.7, 841.0], [96.8, 843.0], [96.9, 847.0], [97.0, 849.0], [97.1, 850.0], [97.2, 852.0], [97.3, 854.0], [97.4, 858.0], [97.5, 861.0], [97.6, 865.0], [97.7, 868.0], [97.8, 869.0], [97.9, 871.0], [98.0, 872.0], [98.1, 873.0], [98.2, 877.0], [98.3, 880.0], [98.4, 884.0], [98.5, 893.0], [98.6, 902.0], [98.7, 907.0], [98.8, 912.0], [98.9, 919.0], [99.0, 926.0], [99.1, 932.0], [99.2, 939.0], [99.3, 945.0], [99.4, 950.0], [99.5, 964.0], [99.6, 978.0], [99.7, 991.0], [99.8, 1005.0], [99.9, 1049.0], [100.0, 1411.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2520.0, "series": [{"data": [[0.0, 25.0], [600.0, 2506.0], [700.0, 1323.0], [200.0, 88.0], [800.0, 390.0], [900.0, 118.0], [1000.0, 18.0], [1100.0, 2.0], [300.0, 572.0], [1200.0, 2.0], [1300.0, 1.0], [1400.0, 1.0], [400.0, 2334.0], [100.0, 103.0], [500.0, 2520.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1400.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 3142.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6861.0, "series": [{"data": [[0.0, 3142.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6861.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 43.586021505376266, "minX": 1.79683914E12, "maxY": 50.0, "series": [{"data": [[1.79683926E12, 49.589064072458925], [1.7968392E12, 50.0], [1.79683914E12, 43.586021505376266]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683926E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 118.77272727272727, "minX": 1.0, "maxY": 841.0, "series": [{"data": [[2.0, 835.0], [3.0, 841.0], [4.0, 825.0], [5.0, 826.0], [6.0, 799.0], [7.0, 620.0], [8.0, 439.0], [9.0, 380.20000000000005], [10.0, 118.77272727272727], [11.0, 187.2], [12.0, 346.125], [13.0, 288.91666666666663], [14.0, 418.5], [15.0, 239.28571428571433], [16.0, 177.14285714285714], [17.0, 187.77777777777777], [18.0, 232.46153846153845], [19.0, 303.15384615384613], [20.0, 318.2307692307692], [21.0, 267.69565217391306], [22.0, 223.05000000000004], [23.0, 306.6315789473684], [24.0, 254.625], [25.0, 377.14285714285717], [26.0, 532.4444444444445], [27.0, 580.9], [28.0, 474.76470588235287], [29.0, 456.5], [30.0, 392.05], [31.0, 320.35], [32.0, 379.15384615384613], [33.0, 382.2608695652173], [34.0, 365.25], [35.0, 417.9230769230769], [36.0, 508.0714285714286], [37.0, 498.4117647058823], [38.0, 598.5714285714286], [39.0, 645.5], [40.0, 711.5000000000001], [41.0, 795.8125], [42.0, 707.3571428571428], [43.0, 651.4545454545455], [44.0, 680.0833333333334], [45.0, 705.0999999999999], [46.0, 774.8181818181819], [47.0, 786.15], [48.0, 644.2], [49.0, 525.4444444444445], [50.0, 585.7562014265953], [1.0, 836.0]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.684894531640545, 576.0775767269837]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 5518.0, "minX": 1.79683914E12, "maxY": 23811.1, "series": [{"data": [[1.79683926E12, 13751.316666666668], [1.7968392E12, 23811.1], [1.79683914E12, 8580.45]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683926E12, 8843.633333333333], [1.7968392E12, 15313.933333333332], [1.79683914E12, 5518.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683926E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 547.4037634408604, "minX": 1.79683914E12, "maxY": 586.5555182824565, "series": [{"data": [[1.79683926E12, 586.5555182824565], [1.7968392E12, 580.3585819449813], [1.79683914E12, 547.4037634408604]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683926E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 547.3672043010752, "minX": 1.79683914E12, "maxY": 586.5467963770532, "series": [{"data": [[1.79683926E12, 586.5467963770532], [1.7968392E12, 580.3425029058508], [1.79683914E12, 547.3672043010752]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683926E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79683914E12, "maxY": 9.031720430107496, "series": [{"data": [[1.79683926E12, 0.0], [1.7968392E12, 3.711933359163107], [1.79683914E12, 9.031720430107496]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683926E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 52.0, "minX": 1.79683914E12, "maxY": 1411.0, "series": [{"data": [[1.79683926E12, 1020.0], [1.7968392E12, 1366.0], [1.79683914E12, 1411.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683926E12, 752.0], [1.7968392E12, 759.0], [1.79683914E12, 752.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683926E12, 928.3599999999997], [1.7968392E12, 912.0], [1.79683914E12, 942.3899999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683926E12, 795.0], [1.7968392E12, 807.0], [1.79683914E12, 817.8999999999996]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683926E12, 321.0], [1.7968392E12, 310.0], [1.79683914E12, 52.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683926E12, 586.0], [1.7968392E12, 574.0], [1.79683914E12, 565.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683926E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 123.5, "minX": 2.0, "maxY": 852.0, "series": [{"data": [[2.0, 282.5], [13.0, 781.0], [55.0, 495.5], [54.0, 727.0], [56.0, 719.0], [57.0, 657.0], [59.0, 852.0], [60.0, 717.5], [62.0, 123.5], [64.0, 473.5], [66.0, 714.0], [65.0, 809.0], [71.0, 613.0], [70.0, 572.0], [69.0, 708.5], [68.0, 649.0], [74.0, 589.5], [73.0, 692.0], [75.0, 686.0], [72.0, 506.0], [78.0, 620.5], [76.0, 612.5], [79.0, 580.0], [77.0, 687.0], [80.0, 604.0], [82.0, 565.5], [81.0, 610.0], [83.0, 636.0], [85.0, 522.5], [87.0, 558.5], [84.0, 544.0], [86.0, 576.5], [90.0, 554.0], [91.0, 614.0], [89.0, 558.0], [88.0, 610.0], [94.0, 573.0], [93.0, 515.5], [92.0, 471.0], [95.0, 568.5], [99.0, 490.0], [96.0, 548.0], [98.0, 507.0], [97.0, 429.0], [103.0, 527.0], [102.0, 463.0], [100.0, 559.5], [105.0, 505.0], [107.0, 469.0], [109.0, 451.5], [108.0, 437.5], [111.0, 458.0], [116.0, 460.5], [133.0, 371.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 133.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 123.5, "minX": 2.0, "maxY": 852.0, "series": [{"data": [[2.0, 280.0], [13.0, 781.0], [55.0, 495.5], [54.0, 727.0], [56.0, 719.0], [57.0, 657.0], [59.0, 852.0], [60.0, 717.5], [62.0, 123.5], [64.0, 473.5], [66.0, 714.0], [65.0, 809.0], [71.0, 613.0], [70.0, 572.0], [69.0, 708.5], [68.0, 649.0], [74.0, 589.5], [73.0, 692.0], [75.0, 686.0], [72.0, 506.0], [78.0, 620.5], [76.0, 612.5], [79.0, 580.0], [77.0, 687.0], [80.0, 604.0], [82.0, 565.5], [81.0, 610.0], [83.0, 636.0], [85.0, 522.5], [87.0, 558.5], [84.0, 544.0], [86.0, 576.5], [90.0, 554.0], [91.0, 614.0], [89.0, 558.0], [88.0, 610.0], [94.0, 573.0], [93.0, 515.5], [92.0, 471.0], [95.0, 568.5], [99.0, 490.0], [96.0, 548.0], [98.0, 507.0], [97.0, 429.0], [103.0, 527.0], [102.0, 463.0], [100.0, 559.5], [105.0, 505.0], [107.0, 469.0], [109.0, 451.5], [108.0, 437.5], [111.0, 458.0], [116.0, 460.5], [133.0, 371.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 133.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 31.833333333333332, "minX": 1.79683914E12, "maxY": 86.01666666666667, "series": [{"data": [[1.79683926E12, 48.86666666666667], [1.7968392E12, 86.01666666666667], [1.79683914E12, 31.833333333333332]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683926E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 31.0, "minX": 1.79683914E12, "maxY": 86.03333333333333, "series": [{"data": [[1.79683926E12, 49.68333333333333], [1.7968392E12, 86.03333333333333], [1.79683914E12, 31.0]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683926E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 31.0, "minX": 1.79683914E12, "maxY": 86.03333333333333, "series": [{"data": [[1.79683926E12, 49.68333333333333], [1.7968392E12, 86.03333333333333], [1.79683914E12, 31.0]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683926E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 31.0, "minX": 1.79683914E12, "maxY": 86.03333333333333, "series": [{"data": [[1.79683926E12, 49.68333333333333], [1.7968392E12, 86.03333333333333], [1.79683914E12, 31.0]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683926E12, "title": "Total Transactions Per Second"}},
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

