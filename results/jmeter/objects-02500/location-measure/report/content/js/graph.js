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
        data: {"result": {"minY": 34.0, "minX": 0.0, "maxY": 1354.0, "series": [{"data": [[0.0, 34.0], [0.1, 54.0], [0.2, 68.0], [0.3, 72.0], [0.4, 80.0], [0.5, 90.0], [0.6, 99.0], [0.7, 108.0], [0.8, 113.0], [0.9, 119.0], [1.0, 126.0], [1.1, 133.0], [1.2, 138.0], [1.3, 142.0], [1.4, 145.0], [1.5, 150.0], [1.6, 156.0], [1.7, 160.0], [1.8, 171.0], [1.9, 179.0], [2.0, 189.0], [2.1, 201.0], [2.2, 206.0], [2.3, 210.0], [2.4, 216.0], [2.5, 223.0], [2.6, 228.0], [2.7, 235.0], [2.8, 244.0], [2.9, 253.0], [3.0, 262.0], [3.1, 268.0], [3.2, 275.0], [3.3, 279.0], [3.4, 286.0], [3.5, 292.0], [3.6, 298.0], [3.7, 302.0], [3.8, 306.0], [3.9, 312.0], [4.0, 317.0], [4.1, 322.0], [4.2, 326.0], [4.3, 329.0], [4.4, 333.0], [4.5, 334.0], [4.6, 337.0], [4.7, 339.0], [4.8, 340.0], [4.9, 342.0], [5.0, 344.0], [5.1, 345.0], [5.2, 346.0], [5.3, 348.0], [5.4, 349.0], [5.5, 350.0], [5.6, 352.0], [5.7, 353.0], [5.8, 353.0], [5.9, 355.0], [6.0, 356.0], [6.1, 357.0], [6.2, 358.0], [6.3, 359.0], [6.4, 361.0], [6.5, 362.0], [6.6, 363.0], [6.7, 364.0], [6.8, 364.0], [6.9, 365.0], [7.0, 367.0], [7.1, 368.0], [7.2, 369.0], [7.3, 370.0], [7.4, 371.0], [7.5, 372.0], [7.6, 373.0], [7.7, 374.0], [7.8, 375.0], [7.9, 376.0], [8.0, 377.0], [8.1, 378.0], [8.2, 378.0], [8.3, 379.0], [8.4, 380.0], [8.5, 381.0], [8.6, 383.0], [8.7, 384.0], [8.8, 385.0], [8.9, 386.0], [9.0, 386.0], [9.1, 387.0], [9.2, 388.0], [9.3, 389.0], [9.4, 389.0], [9.5, 390.0], [9.6, 391.0], [9.7, 392.0], [9.8, 393.0], [9.9, 393.0], [10.0, 394.0], [10.1, 395.0], [10.2, 396.0], [10.3, 397.0], [10.4, 398.0], [10.5, 399.0], [10.6, 399.0], [10.7, 401.0], [10.8, 402.0], [10.9, 402.0], [11.0, 403.0], [11.1, 404.0], [11.2, 404.0], [11.3, 405.0], [11.4, 406.0], [11.5, 406.0], [11.6, 407.0], [11.7, 408.0], [11.8, 409.0], [11.9, 409.0], [12.0, 410.0], [12.1, 411.0], [12.2, 412.0], [12.3, 412.0], [12.4, 413.0], [12.5, 414.0], [12.6, 414.0], [12.7, 415.0], [12.8, 417.0], [12.9, 418.0], [13.0, 419.0], [13.1, 420.0], [13.2, 420.0], [13.3, 421.0], [13.4, 421.0], [13.5, 422.0], [13.6, 423.0], [13.7, 423.0], [13.8, 424.0], [13.9, 424.0], [14.0, 425.0], [14.1, 426.0], [14.2, 426.0], [14.3, 427.0], [14.4, 428.0], [14.5, 428.0], [14.6, 428.0], [14.7, 429.0], [14.8, 429.0], [14.9, 430.0], [15.0, 431.0], [15.1, 431.0], [15.2, 432.0], [15.3, 432.0], [15.4, 432.0], [15.5, 433.0], [15.6, 433.0], [15.7, 434.0], [15.8, 434.0], [15.9, 435.0], [16.0, 435.0], [16.1, 435.0], [16.2, 436.0], [16.3, 436.0], [16.4, 437.0], [16.5, 437.0], [16.6, 437.0], [16.7, 438.0], [16.8, 438.0], [16.9, 439.0], [17.0, 439.0], [17.1, 440.0], [17.2, 440.0], [17.3, 441.0], [17.4, 441.0], [17.5, 442.0], [17.6, 442.0], [17.7, 443.0], [17.8, 443.0], [17.9, 443.0], [18.0, 444.0], [18.1, 444.0], [18.2, 444.0], [18.3, 445.0], [18.4, 445.0], [18.5, 446.0], [18.6, 446.0], [18.7, 446.0], [18.8, 447.0], [18.9, 447.0], [19.0, 448.0], [19.1, 448.0], [19.2, 449.0], [19.3, 449.0], [19.4, 450.0], [19.5, 450.0], [19.6, 451.0], [19.7, 451.0], [19.8, 451.0], [19.9, 452.0], [20.0, 452.0], [20.1, 453.0], [20.2, 454.0], [20.3, 454.0], [20.4, 455.0], [20.5, 455.0], [20.6, 455.0], [20.7, 456.0], [20.8, 456.0], [20.9, 456.0], [21.0, 457.0], [21.1, 457.0], [21.2, 458.0], [21.3, 458.0], [21.4, 459.0], [21.5, 459.0], [21.6, 459.0], [21.7, 460.0], [21.8, 460.0], [21.9, 461.0], [22.0, 461.0], [22.1, 462.0], [22.2, 462.0], [22.3, 462.0], [22.4, 463.0], [22.5, 463.0], [22.6, 463.0], [22.7, 463.0], [22.8, 464.0], [22.9, 464.0], [23.0, 465.0], [23.1, 465.0], [23.2, 465.0], [23.3, 465.0], [23.4, 466.0], [23.5, 466.0], [23.6, 467.0], [23.7, 467.0], [23.8, 467.0], [23.9, 467.0], [24.0, 468.0], [24.1, 468.0], [24.2, 469.0], [24.3, 469.0], [24.4, 470.0], [24.5, 470.0], [24.6, 470.0], [24.7, 470.0], [24.8, 471.0], [24.9, 471.0], [25.0, 471.0], [25.1, 472.0], [25.2, 472.0], [25.3, 472.0], [25.4, 473.0], [25.5, 473.0], [25.6, 473.0], [25.7, 473.0], [25.8, 474.0], [25.9, 474.0], [26.0, 474.0], [26.1, 475.0], [26.2, 475.0], [26.3, 475.0], [26.4, 476.0], [26.5, 476.0], [26.6, 476.0], [26.7, 476.0], [26.8, 477.0], [26.9, 477.0], [27.0, 477.0], [27.1, 478.0], [27.2, 478.0], [27.3, 478.0], [27.4, 478.0], [27.5, 479.0], [27.6, 479.0], [27.7, 479.0], [27.8, 480.0], [27.9, 480.0], [28.0, 480.0], [28.1, 481.0], [28.2, 481.0], [28.3, 481.0], [28.4, 481.0], [28.5, 481.0], [28.6, 482.0], [28.7, 482.0], [28.8, 483.0], [28.9, 483.0], [29.0, 483.0], [29.1, 484.0], [29.2, 484.0], [29.3, 484.0], [29.4, 485.0], [29.5, 485.0], [29.6, 485.0], [29.7, 485.0], [29.8, 486.0], [29.9, 486.0], [30.0, 487.0], [30.1, 487.0], [30.2, 487.0], [30.3, 487.0], [30.4, 488.0], [30.5, 488.0], [30.6, 488.0], [30.7, 489.0], [30.8, 489.0], [30.9, 489.0], [31.0, 489.0], [31.1, 490.0], [31.2, 490.0], [31.3, 490.0], [31.4, 490.0], [31.5, 491.0], [31.6, 491.0], [31.7, 492.0], [31.8, 492.0], [31.9, 493.0], [32.0, 493.0], [32.1, 493.0], [32.2, 494.0], [32.3, 494.0], [32.4, 494.0], [32.5, 495.0], [32.6, 495.0], [32.7, 495.0], [32.8, 496.0], [32.9, 496.0], [33.0, 497.0], [33.1, 497.0], [33.2, 497.0], [33.3, 497.0], [33.4, 498.0], [33.5, 498.0], [33.6, 498.0], [33.7, 499.0], [33.8, 499.0], [33.9, 499.0], [34.0, 500.0], [34.1, 500.0], [34.2, 500.0], [34.3, 501.0], [34.4, 501.0], [34.5, 501.0], [34.6, 502.0], [34.7, 502.0], [34.8, 502.0], [34.9, 503.0], [35.0, 503.0], [35.1, 504.0], [35.2, 504.0], [35.3, 504.0], [35.4, 505.0], [35.5, 505.0], [35.6, 505.0], [35.7, 506.0], [35.8, 506.0], [35.9, 507.0], [36.0, 507.0], [36.1, 507.0], [36.2, 508.0], [36.3, 508.0], [36.4, 509.0], [36.5, 509.0], [36.6, 509.0], [36.7, 510.0], [36.8, 510.0], [36.9, 511.0], [37.0, 511.0], [37.1, 511.0], [37.2, 512.0], [37.3, 512.0], [37.4, 513.0], [37.5, 513.0], [37.6, 513.0], [37.7, 514.0], [37.8, 514.0], [37.9, 514.0], [38.0, 515.0], [38.1, 515.0], [38.2, 516.0], [38.3, 516.0], [38.4, 516.0], [38.5, 516.0], [38.6, 517.0], [38.7, 518.0], [38.8, 518.0], [38.9, 518.0], [39.0, 519.0], [39.1, 519.0], [39.2, 520.0], [39.3, 520.0], [39.4, 521.0], [39.5, 521.0], [39.6, 522.0], [39.7, 522.0], [39.8, 522.0], [39.9, 523.0], [40.0, 523.0], [40.1, 524.0], [40.2, 524.0], [40.3, 525.0], [40.4, 525.0], [40.5, 526.0], [40.6, 526.0], [40.7, 526.0], [40.8, 527.0], [40.9, 527.0], [41.0, 528.0], [41.1, 528.0], [41.2, 528.0], [41.3, 529.0], [41.4, 529.0], [41.5, 529.0], [41.6, 530.0], [41.7, 530.0], [41.8, 531.0], [41.9, 531.0], [42.0, 532.0], [42.1, 532.0], [42.2, 533.0], [42.3, 533.0], [42.4, 534.0], [42.5, 534.0], [42.6, 534.0], [42.7, 535.0], [42.8, 535.0], [42.9, 535.0], [43.0, 536.0], [43.1, 536.0], [43.2, 537.0], [43.3, 537.0], [43.4, 538.0], [43.5, 538.0], [43.6, 538.0], [43.7, 539.0], [43.8, 540.0], [43.9, 540.0], [44.0, 540.0], [44.1, 541.0], [44.2, 541.0], [44.3, 542.0], [44.4, 542.0], [44.5, 542.0], [44.6, 543.0], [44.7, 543.0], [44.8, 544.0], [44.9, 544.0], [45.0, 544.0], [45.1, 545.0], [45.2, 545.0], [45.3, 546.0], [45.4, 546.0], [45.5, 547.0], [45.6, 547.0], [45.7, 547.0], [45.8, 548.0], [45.9, 549.0], [46.0, 549.0], [46.1, 549.0], [46.2, 550.0], [46.3, 551.0], [46.4, 551.0], [46.5, 552.0], [46.6, 552.0], [46.7, 553.0], [46.8, 553.0], [46.9, 553.0], [47.0, 554.0], [47.1, 554.0], [47.2, 555.0], [47.3, 555.0], [47.4, 555.0], [47.5, 556.0], [47.6, 556.0], [47.7, 556.0], [47.8, 557.0], [47.9, 557.0], [48.0, 558.0], [48.1, 558.0], [48.2, 558.0], [48.3, 559.0], [48.4, 559.0], [48.5, 560.0], [48.6, 560.0], [48.7, 561.0], [48.8, 561.0], [48.9, 562.0], [49.0, 562.0], [49.1, 562.0], [49.2, 563.0], [49.3, 563.0], [49.4, 564.0], [49.5, 564.0], [49.6, 564.0], [49.7, 565.0], [49.8, 565.0], [49.9, 565.0], [50.0, 566.0], [50.1, 566.0], [50.2, 567.0], [50.3, 567.0], [50.4, 568.0], [50.5, 568.0], [50.6, 569.0], [50.7, 569.0], [50.8, 570.0], [50.9, 570.0], [51.0, 570.0], [51.1, 570.0], [51.2, 571.0], [51.3, 571.0], [51.4, 571.0], [51.5, 572.0], [51.6, 572.0], [51.7, 572.0], [51.8, 573.0], [51.9, 573.0], [52.0, 574.0], [52.1, 574.0], [52.2, 574.0], [52.3, 575.0], [52.4, 575.0], [52.5, 575.0], [52.6, 576.0], [52.7, 576.0], [52.8, 576.0], [52.9, 576.0], [53.0, 577.0], [53.1, 577.0], [53.2, 578.0], [53.3, 578.0], [53.4, 578.0], [53.5, 579.0], [53.6, 579.0], [53.7, 579.0], [53.8, 580.0], [53.9, 580.0], [54.0, 580.0], [54.1, 581.0], [54.2, 581.0], [54.3, 581.0], [54.4, 582.0], [54.5, 582.0], [54.6, 582.0], [54.7, 582.0], [54.8, 583.0], [54.9, 583.0], [55.0, 583.0], [55.1, 584.0], [55.2, 584.0], [55.3, 584.0], [55.4, 585.0], [55.5, 585.0], [55.6, 585.0], [55.7, 585.0], [55.8, 586.0], [55.9, 586.0], [56.0, 587.0], [56.1, 587.0], [56.2, 587.0], [56.3, 587.0], [56.4, 588.0], [56.5, 588.0], [56.6, 588.0], [56.7, 589.0], [56.8, 589.0], [56.9, 589.0], [57.0, 589.0], [57.1, 590.0], [57.2, 590.0], [57.3, 590.0], [57.4, 590.0], [57.5, 591.0], [57.6, 591.0], [57.7, 591.0], [57.8, 591.0], [57.9, 592.0], [58.0, 592.0], [58.1, 592.0], [58.2, 593.0], [58.3, 593.0], [58.4, 593.0], [58.5, 594.0], [58.6, 594.0], [58.7, 594.0], [58.8, 594.0], [58.9, 595.0], [59.0, 595.0], [59.1, 595.0], [59.2, 595.0], [59.3, 596.0], [59.4, 596.0], [59.5, 596.0], [59.6, 596.0], [59.7, 597.0], [59.8, 597.0], [59.9, 597.0], [60.0, 597.0], [60.1, 598.0], [60.2, 598.0], [60.3, 599.0], [60.4, 599.0], [60.5, 599.0], [60.6, 600.0], [60.7, 600.0], [60.8, 600.0], [60.9, 601.0], [61.0, 601.0], [61.1, 602.0], [61.2, 602.0], [61.3, 602.0], [61.4, 602.0], [61.5, 603.0], [61.6, 603.0], [61.7, 603.0], [61.8, 604.0], [61.9, 604.0], [62.0, 604.0], [62.1, 605.0], [62.2, 605.0], [62.3, 605.0], [62.4, 605.0], [62.5, 606.0], [62.6, 606.0], [62.7, 606.0], [62.8, 606.0], [62.9, 607.0], [63.0, 607.0], [63.1, 607.0], [63.2, 608.0], [63.3, 608.0], [63.4, 608.0], [63.5, 609.0], [63.6, 609.0], [63.7, 609.0], [63.8, 610.0], [63.9, 610.0], [64.0, 610.0], [64.1, 611.0], [64.2, 611.0], [64.3, 612.0], [64.4, 612.0], [64.5, 612.0], [64.6, 612.0], [64.7, 613.0], [64.8, 613.0], [64.9, 613.0], [65.0, 614.0], [65.1, 614.0], [65.2, 615.0], [65.3, 615.0], [65.4, 615.0], [65.5, 616.0], [65.6, 616.0], [65.7, 616.0], [65.8, 617.0], [65.9, 617.0], [66.0, 617.0], [66.1, 618.0], [66.2, 618.0], [66.3, 619.0], [66.4, 619.0], [66.5, 619.0], [66.6, 620.0], [66.7, 620.0], [66.8, 620.0], [66.9, 621.0], [67.0, 621.0], [67.1, 621.0], [67.2, 621.0], [67.3, 622.0], [67.4, 622.0], [67.5, 622.0], [67.6, 623.0], [67.7, 623.0], [67.8, 623.0], [67.9, 623.0], [68.0, 624.0], [68.1, 624.0], [68.2, 624.0], [68.3, 625.0], [68.4, 625.0], [68.5, 626.0], [68.6, 626.0], [68.7, 626.0], [68.8, 627.0], [68.9, 627.0], [69.0, 627.0], [69.1, 628.0], [69.2, 628.0], [69.3, 628.0], [69.4, 629.0], [69.5, 629.0], [69.6, 629.0], [69.7, 629.0], [69.8, 630.0], [69.9, 630.0], [70.0, 631.0], [70.1, 631.0], [70.2, 631.0], [70.3, 632.0], [70.4, 632.0], [70.5, 632.0], [70.6, 632.0], [70.7, 633.0], [70.8, 633.0], [70.9, 634.0], [71.0, 634.0], [71.1, 635.0], [71.2, 635.0], [71.3, 635.0], [71.4, 636.0], [71.5, 636.0], [71.6, 637.0], [71.7, 637.0], [71.8, 638.0], [71.9, 638.0], [72.0, 638.0], [72.1, 639.0], [72.2, 639.0], [72.3, 640.0], [72.4, 640.0], [72.5, 641.0], [72.6, 641.0], [72.7, 642.0], [72.8, 642.0], [72.9, 642.0], [73.0, 643.0], [73.1, 643.0], [73.2, 643.0], [73.3, 644.0], [73.4, 644.0], [73.5, 644.0], [73.6, 645.0], [73.7, 645.0], [73.8, 646.0], [73.9, 646.0], [74.0, 647.0], [74.1, 647.0], [74.2, 648.0], [74.3, 648.0], [74.4, 648.0], [74.5, 649.0], [74.6, 650.0], [74.7, 650.0], [74.8, 650.0], [74.9, 650.0], [75.0, 651.0], [75.1, 651.0], [75.2, 651.0], [75.3, 652.0], [75.4, 652.0], [75.5, 652.0], [75.6, 653.0], [75.7, 654.0], [75.8, 654.0], [75.9, 654.0], [76.0, 655.0], [76.1, 655.0], [76.2, 656.0], [76.3, 656.0], [76.4, 657.0], [76.5, 657.0], [76.6, 658.0], [76.7, 658.0], [76.8, 659.0], [76.9, 659.0], [77.0, 659.0], [77.1, 660.0], [77.2, 660.0], [77.3, 660.0], [77.4, 661.0], [77.5, 661.0], [77.6, 662.0], [77.7, 662.0], [77.8, 662.0], [77.9, 663.0], [78.0, 663.0], [78.1, 664.0], [78.2, 664.0], [78.3, 665.0], [78.4, 665.0], [78.5, 666.0], [78.6, 666.0], [78.7, 666.0], [78.8, 667.0], [78.9, 667.0], [79.0, 668.0], [79.1, 668.0], [79.2, 669.0], [79.3, 669.0], [79.4, 669.0], [79.5, 670.0], [79.6, 670.0], [79.7, 671.0], [79.8, 671.0], [79.9, 672.0], [80.0, 672.0], [80.1, 673.0], [80.2, 673.0], [80.3, 673.0], [80.4, 674.0], [80.5, 674.0], [80.6, 675.0], [80.7, 675.0], [80.8, 675.0], [80.9, 676.0], [81.0, 677.0], [81.1, 677.0], [81.2, 678.0], [81.3, 678.0], [81.4, 679.0], [81.5, 679.0], [81.6, 680.0], [81.7, 680.0], [81.8, 681.0], [81.9, 681.0], [82.0, 682.0], [82.1, 682.0], [82.2, 683.0], [82.3, 683.0], [82.4, 684.0], [82.5, 684.0], [82.6, 685.0], [82.7, 685.0], [82.8, 686.0], [82.9, 687.0], [83.0, 687.0], [83.1, 688.0], [83.2, 688.0], [83.3, 688.0], [83.4, 689.0], [83.5, 689.0], [83.6, 690.0], [83.7, 690.0], [83.8, 691.0], [83.9, 691.0], [84.0, 691.0], [84.1, 692.0], [84.2, 692.0], [84.3, 692.0], [84.4, 693.0], [84.5, 694.0], [84.6, 694.0], [84.7, 695.0], [84.8, 695.0], [84.9, 695.0], [85.0, 696.0], [85.1, 696.0], [85.2, 697.0], [85.3, 697.0], [85.4, 697.0], [85.5, 698.0], [85.6, 698.0], [85.7, 699.0], [85.8, 700.0], [85.9, 701.0], [86.0, 701.0], [86.1, 702.0], [86.2, 702.0], [86.3, 702.0], [86.4, 703.0], [86.5, 704.0], [86.6, 704.0], [86.7, 705.0], [86.8, 705.0], [86.9, 706.0], [87.0, 707.0], [87.1, 707.0], [87.2, 708.0], [87.3, 708.0], [87.4, 708.0], [87.5, 709.0], [87.6, 709.0], [87.7, 710.0], [87.8, 710.0], [87.9, 711.0], [88.0, 712.0], [88.1, 712.0], [88.2, 713.0], [88.3, 713.0], [88.4, 714.0], [88.5, 715.0], [88.6, 715.0], [88.7, 716.0], [88.8, 716.0], [88.9, 717.0], [89.0, 718.0], [89.1, 718.0], [89.2, 719.0], [89.3, 719.0], [89.4, 720.0], [89.5, 720.0], [89.6, 721.0], [89.7, 721.0], [89.8, 722.0], [89.9, 723.0], [90.0, 724.0], [90.1, 724.0], [90.2, 725.0], [90.3, 725.0], [90.4, 726.0], [90.5, 727.0], [90.6, 727.0], [90.7, 728.0], [90.8, 728.0], [90.9, 729.0], [91.0, 730.0], [91.1, 730.0], [91.2, 732.0], [91.3, 732.0], [91.4, 733.0], [91.5, 733.0], [91.6, 734.0], [91.7, 734.0], [91.8, 734.0], [91.9, 735.0], [92.0, 735.0], [92.1, 736.0], [92.2, 737.0], [92.3, 738.0], [92.4, 739.0], [92.5, 740.0], [92.6, 740.0], [92.7, 741.0], [92.8, 742.0], [92.9, 743.0], [93.0, 744.0], [93.1, 744.0], [93.2, 745.0], [93.3, 746.0], [93.4, 746.0], [93.5, 747.0], [93.6, 748.0], [93.7, 749.0], [93.8, 750.0], [93.9, 751.0], [94.0, 751.0], [94.1, 752.0], [94.2, 753.0], [94.3, 754.0], [94.4, 756.0], [94.5, 756.0], [94.6, 758.0], [94.7, 759.0], [94.8, 760.0], [94.9, 761.0], [95.0, 762.0], [95.1, 764.0], [95.2, 764.0], [95.3, 766.0], [95.4, 767.0], [95.5, 768.0], [95.6, 769.0], [95.7, 769.0], [95.8, 770.0], [95.9, 771.0], [96.0, 772.0], [96.1, 773.0], [96.2, 775.0], [96.3, 777.0], [96.4, 779.0], [96.5, 780.0], [96.6, 783.0], [96.7, 786.0], [96.8, 787.0], [96.9, 790.0], [97.0, 792.0], [97.1, 793.0], [97.2, 795.0], [97.3, 796.0], [97.4, 798.0], [97.5, 800.0], [97.6, 804.0], [97.7, 807.0], [97.8, 809.0], [97.9, 810.0], [98.0, 813.0], [98.1, 816.0], [98.2, 819.0], [98.3, 821.0], [98.4, 825.0], [98.5, 827.0], [98.6, 831.0], [98.7, 833.0], [98.8, 837.0], [98.9, 841.0], [99.0, 847.0], [99.1, 854.0], [99.2, 860.0], [99.3, 863.0], [99.4, 879.0], [99.5, 886.0], [99.6, 894.0], [99.7, 904.0], [99.8, 923.0], [99.9, 988.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2743.0, "series": [{"data": [[0.0, 64.0], [600.0, 2608.0], [700.0, 1212.0], [200.0, 158.0], [800.0, 225.0], [900.0, 26.0], [1000.0, 5.0], [1100.0, 2.0], [300.0, 722.0], [1200.0, 2.0], [1300.0, 1.0], [100.0, 153.0], [400.0, 2415.0], [500.0, 2743.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1300.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 3544.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6792.0, "series": [{"data": [[0.0, 3544.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6792.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 44.89027595269381, "minX": 1.79683692E12, "maxY": 50.0, "series": [{"data": [[1.79683698E12, 50.0], [1.79683692E12, 44.89027595269381], [1.79683704E12, 49.43692022263452]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683704E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 73.34782608695652, "minX": 2.0, "maxY": 758.3333333333334, "series": [{"data": [[32.0, 318.94444444444446], [33.0, 364.6], [2.0, 299.0], [34.0, 395.3571428571429], [35.0, 446.625], [36.0, 456.11111111111114], [37.0, 416.06666666666666], [38.0, 459.2499999999999], [39.0, 461.75000000000006], [40.0, 505.0000000000001], [41.0, 481.43750000000006], [42.0, 492.74999999999994], [43.0, 464.6666666666667], [44.0, 450.5999999999999], [45.0, 488.0909090909092], [46.0, 611.1111111111111], [47.0, 681.4999999999999], [48.0, 758.3333333333334], [49.0, 667.9047619047619], [3.0, 286.0], [50.0, 574.7907971619337], [4.0, 337.0], [7.0, 500.0], [8.0, 252.66666666666669], [9.0, 301.52941176470586], [10.0, 73.34782608695652], [11.0, 150.65], [12.0, 108.00000000000001], [13.0, 157.875], [14.0, 148.26315789473682], [15.0, 153.99999999999997], [16.0, 154.52631578947367], [17.0, 131.96296296296293], [18.0, 226.83333333333334], [19.0, 224.62499999999997], [20.0, 238.57142857142853], [21.0, 356.73333333333335], [22.0, 242.21052631578948], [23.0, 223.14285714285714], [24.0, 294.24999999999994], [25.0, 308.53846153846155], [26.0, 306.90000000000003], [27.0, 272.65000000000003], [28.0, 253.4333333333333], [29.0, 199.22727272727272], [30.0, 291.4761904761905], [31.0, 311.66666666666663]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.37770897832811, 556.493614551081]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 6396.133333333333, "minX": 1.79683692E12, "maxY": 23693.533333333333, "series": [{"data": [[1.79683698E12, 23693.533333333333], [1.79683692E12, 14043.516666666666], [1.79683704E12, 9946.5]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683698E12, 15236.8], [1.79683692E12, 9030.533333333333], [1.79683704E12, 6396.133333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683704E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 509.0643889618931, "minX": 1.79683692E12, "maxY": 583.610981308411, "series": [{"data": [[1.79683698E12, 583.610981308411], [1.79683692E12, 509.0643889618931], [1.79683704E12, 558.8589981447116]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683704E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 509.0367936925091, "minX": 1.79683692E12, "maxY": 583.5981308411198, "series": [{"data": [[1.79683698E12, 583.5981308411198], [1.79683692E12, 509.0367936925091], [1.79683704E12, 558.8492578849721]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683704E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79683692E12, "maxY": 4.53252299605783, "series": [{"data": [[1.79683698E12, 3.470794392523357], [1.79683692E12, 4.53252299605783], [1.79683704E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683704E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 34.0, "minX": 1.79683692E12, "maxY": 1354.0, "series": [{"data": [[1.79683698E12, 1235.0], [1.79683692E12, 1354.0], [1.79683704E12, 803.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683698E12, 746.0], [1.79683692E12, 713.0], [1.79683704E12, 703.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683698E12, 879.6300000000001], [1.79683692E12, 826.5500000000002], [1.79683704E12, 756.4299999999998]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683698E12, 790.0], [1.79683692E12, 740.0], [1.79683704E12, 730.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683698E12, 325.0], [1.79683692E12, 34.0], [1.79683704E12, 286.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683698E12, 590.0], [1.79683692E12, 518.0], [1.79683704E12, 571.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683704E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 218.0, "minX": 5.0, "maxY": 797.5, "series": [{"data": [[5.0, 294.0], [61.0, 524.0], [60.0, 797.5], [65.0, 708.0], [67.0, 795.5], [66.0, 694.0], [70.0, 550.0], [69.0, 707.0], [68.0, 711.0], [71.0, 666.0], [74.0, 581.0], [75.0, 668.0], [73.0, 656.0], [72.0, 638.0], [76.0, 218.0], [77.0, 450.0], [79.0, 639.0], [78.0, 629.5], [82.0, 571.5], [80.0, 561.5], [81.0, 599.0], [83.0, 525.5], [86.0, 529.5], [87.0, 552.0], [85.0, 615.0], [84.0, 622.5], [88.0, 559.0], [89.0, 553.0], [91.0, 553.5], [90.0, 553.0], [94.0, 493.5], [92.0, 544.0], [95.0, 612.5], [97.0, 470.0], [99.0, 551.0], [98.0, 519.0], [96.0, 532.0], [100.0, 508.0], [103.0, 516.0], [102.0, 526.0], [106.0, 381.0], [105.0, 480.5], [104.0, 483.5], [109.0, 474.0], [108.0, 446.5], [110.0, 441.0], [112.0, 438.0], [117.0, 435.0], [121.0, 434.0], [123.0, 458.0], [122.0, 383.0], [126.0, 439.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 126.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 218.0, "minX": 5.0, "maxY": 797.5, "series": [{"data": [[5.0, 294.0], [61.0, 524.0], [60.0, 797.5], [65.0, 708.0], [67.0, 795.5], [66.0, 694.0], [70.0, 550.0], [69.0, 707.0], [68.0, 711.0], [71.0, 666.0], [74.0, 581.0], [75.0, 668.0], [73.0, 655.5], [72.0, 638.0], [76.0, 218.0], [77.0, 450.0], [79.0, 639.0], [78.0, 629.5], [82.0, 571.5], [80.0, 561.5], [81.0, 599.0], [83.0, 525.5], [86.0, 529.5], [87.0, 552.0], [85.0, 615.0], [84.0, 622.5], [88.0, 559.0], [89.0, 553.0], [91.0, 553.5], [90.0, 553.0], [94.0, 493.5], [92.0, 544.0], [95.0, 612.5], [97.0, 470.0], [99.0, 551.0], [98.0, 519.0], [96.0, 532.0], [100.0, 508.0], [103.0, 516.0], [102.0, 526.0], [106.0, 380.5], [105.0, 480.5], [104.0, 483.5], [109.0, 474.0], [108.0, 446.5], [110.0, 441.0], [112.0, 438.0], [117.0, 435.0], [121.0, 434.0], [123.0, 458.0], [122.0, 383.0], [126.0, 439.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 126.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 35.1, "minX": 1.79683692E12, "maxY": 85.6, "series": [{"data": [[1.79683698E12, 85.6], [1.79683692E12, 51.56666666666667], [1.79683704E12, 35.1]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683704E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 35.93333333333333, "minX": 1.79683692E12, "maxY": 85.6, "series": [{"data": [[1.79683698E12, 85.6], [1.79683692E12, 50.733333333333334], [1.79683704E12, 35.93333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683704E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 35.93333333333333, "minX": 1.79683692E12, "maxY": 85.6, "series": [{"data": [[1.79683698E12, 85.6], [1.79683692E12, 50.733333333333334], [1.79683704E12, 35.93333333333333]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683704E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 35.93333333333333, "minX": 1.79683692E12, "maxY": 85.6, "series": [{"data": [[1.79683698E12, 85.6], [1.79683692E12, 50.733333333333334], [1.79683704E12, 35.93333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683704E12, "title": "Total Transactions Per Second"}},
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

