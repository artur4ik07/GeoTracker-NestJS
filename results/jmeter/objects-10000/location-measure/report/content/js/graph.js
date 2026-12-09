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
        data: {"result": {"minY": 69.0, "minX": 0.0, "maxY": 2008.0, "series": [{"data": [[0.0, 69.0], [0.1, 95.0], [0.2, 114.0], [0.3, 129.0], [0.4, 158.0], [0.5, 169.0], [0.6, 182.0], [0.7, 194.0], [0.8, 205.0], [0.9, 213.0], [1.0, 218.0], [1.1, 226.0], [1.2, 235.0], [1.3, 249.0], [1.4, 265.0], [1.5, 282.0], [1.6, 296.0], [1.7, 305.0], [1.8, 328.0], [1.9, 347.0], [2.0, 353.0], [2.1, 358.0], [2.2, 361.0], [2.3, 366.0], [2.4, 371.0], [2.5, 378.0], [2.6, 383.0], [2.7, 386.0], [2.8, 387.0], [2.9, 389.0], [3.0, 391.0], [3.1, 393.0], [3.2, 395.0], [3.3, 397.0], [3.4, 398.0], [3.5, 399.0], [3.6, 401.0], [3.7, 403.0], [3.8, 403.0], [3.9, 405.0], [4.0, 406.0], [4.1, 406.0], [4.2, 407.0], [4.3, 408.0], [4.4, 409.0], [4.5, 409.0], [4.6, 410.0], [4.7, 411.0], [4.8, 412.0], [4.9, 413.0], [5.0, 414.0], [5.1, 415.0], [5.2, 415.0], [5.3, 416.0], [5.4, 417.0], [5.5, 418.0], [5.6, 419.0], [5.7, 420.0], [5.8, 420.0], [5.9, 421.0], [6.0, 422.0], [6.1, 423.0], [6.2, 423.0], [6.3, 424.0], [6.4, 425.0], [6.5, 426.0], [6.6, 426.0], [6.7, 427.0], [6.8, 428.0], [6.9, 429.0], [7.0, 429.0], [7.1, 430.0], [7.2, 431.0], [7.3, 432.0], [7.4, 433.0], [7.5, 433.0], [7.6, 434.0], [7.7, 435.0], [7.8, 435.0], [7.9, 436.0], [8.0, 437.0], [8.1, 437.0], [8.2, 438.0], [8.3, 438.0], [8.4, 439.0], [8.5, 440.0], [8.6, 440.0], [8.7, 441.0], [8.8, 442.0], [8.9, 442.0], [9.0, 443.0], [9.1, 443.0], [9.2, 444.0], [9.3, 444.0], [9.4, 445.0], [9.5, 446.0], [9.6, 446.0], [9.7, 447.0], [9.8, 447.0], [9.9, 447.0], [10.0, 448.0], [10.1, 449.0], [10.2, 449.0], [10.3, 449.0], [10.4, 450.0], [10.5, 450.0], [10.6, 451.0], [10.7, 451.0], [10.8, 452.0], [10.9, 452.0], [11.0, 453.0], [11.1, 454.0], [11.2, 454.0], [11.3, 455.0], [11.4, 455.0], [11.5, 456.0], [11.6, 457.0], [11.7, 458.0], [11.8, 458.0], [11.9, 459.0], [12.0, 459.0], [12.1, 460.0], [12.2, 461.0], [12.3, 461.0], [12.4, 461.0], [12.5, 462.0], [12.6, 462.0], [12.7, 463.0], [12.8, 463.0], [12.9, 464.0], [13.0, 464.0], [13.1, 465.0], [13.2, 465.0], [13.3, 466.0], [13.4, 466.0], [13.5, 466.0], [13.6, 467.0], [13.7, 468.0], [13.8, 468.0], [13.9, 468.0], [14.0, 469.0], [14.1, 469.0], [14.2, 470.0], [14.3, 470.0], [14.4, 471.0], [14.5, 471.0], [14.6, 472.0], [14.7, 472.0], [14.8, 473.0], [14.9, 473.0], [15.0, 474.0], [15.1, 474.0], [15.2, 474.0], [15.3, 475.0], [15.4, 475.0], [15.5, 475.0], [15.6, 476.0], [15.7, 477.0], [15.8, 477.0], [15.9, 478.0], [16.0, 478.0], [16.1, 478.0], [16.2, 479.0], [16.3, 479.0], [16.4, 480.0], [16.5, 480.0], [16.6, 481.0], [16.7, 481.0], [16.8, 481.0], [16.9, 482.0], [17.0, 482.0], [17.1, 482.0], [17.2, 483.0], [17.3, 483.0], [17.4, 483.0], [17.5, 484.0], [17.6, 484.0], [17.7, 485.0], [17.8, 486.0], [17.9, 487.0], [18.0, 487.0], [18.1, 487.0], [18.2, 488.0], [18.3, 488.0], [18.4, 489.0], [18.5, 489.0], [18.6, 490.0], [18.7, 490.0], [18.8, 491.0], [18.9, 491.0], [19.0, 492.0], [19.1, 492.0], [19.2, 492.0], [19.3, 493.0], [19.4, 493.0], [19.5, 494.0], [19.6, 494.0], [19.7, 494.0], [19.8, 495.0], [19.9, 495.0], [20.0, 496.0], [20.1, 496.0], [20.2, 497.0], [20.3, 497.0], [20.4, 498.0], [20.5, 498.0], [20.6, 498.0], [20.7, 499.0], [20.8, 499.0], [20.9, 499.0], [21.0, 500.0], [21.1, 500.0], [21.2, 501.0], [21.3, 501.0], [21.4, 502.0], [21.5, 502.0], [21.6, 503.0], [21.7, 503.0], [21.8, 503.0], [21.9, 504.0], [22.0, 504.0], [22.1, 504.0], [22.2, 505.0], [22.3, 505.0], [22.4, 506.0], [22.5, 506.0], [22.6, 507.0], [22.7, 507.0], [22.8, 507.0], [22.9, 508.0], [23.0, 508.0], [23.1, 508.0], [23.2, 509.0], [23.3, 509.0], [23.4, 509.0], [23.5, 510.0], [23.6, 510.0], [23.7, 510.0], [23.8, 511.0], [23.9, 511.0], [24.0, 512.0], [24.1, 512.0], [24.2, 513.0], [24.3, 513.0], [24.4, 514.0], [24.5, 514.0], [24.6, 515.0], [24.7, 515.0], [24.8, 515.0], [24.9, 516.0], [25.0, 517.0], [25.1, 517.0], [25.2, 518.0], [25.3, 518.0], [25.4, 519.0], [25.5, 519.0], [25.6, 519.0], [25.7, 520.0], [25.8, 521.0], [25.9, 521.0], [26.0, 521.0], [26.1, 522.0], [26.2, 522.0], [26.3, 523.0], [26.4, 523.0], [26.5, 523.0], [26.6, 524.0], [26.7, 524.0], [26.8, 525.0], [26.9, 525.0], [27.0, 526.0], [27.1, 526.0], [27.2, 527.0], [27.3, 527.0], [27.4, 528.0], [27.5, 528.0], [27.6, 529.0], [27.7, 530.0], [27.8, 530.0], [27.9, 530.0], [28.0, 531.0], [28.1, 531.0], [28.2, 532.0], [28.3, 532.0], [28.4, 533.0], [28.5, 533.0], [28.6, 534.0], [28.7, 535.0], [28.8, 536.0], [28.9, 537.0], [29.0, 537.0], [29.1, 538.0], [29.2, 538.0], [29.3, 539.0], [29.4, 540.0], [29.5, 541.0], [29.6, 541.0], [29.7, 542.0], [29.8, 542.0], [29.9, 542.0], [30.0, 543.0], [30.1, 543.0], [30.2, 544.0], [30.3, 545.0], [30.4, 545.0], [30.5, 545.0], [30.6, 546.0], [30.7, 546.0], [30.8, 547.0], [30.9, 547.0], [31.0, 548.0], [31.1, 548.0], [31.2, 549.0], [31.3, 549.0], [31.4, 549.0], [31.5, 550.0], [31.6, 550.0], [31.7, 551.0], [31.8, 551.0], [31.9, 551.0], [32.0, 552.0], [32.1, 552.0], [32.2, 553.0], [32.3, 553.0], [32.4, 553.0], [32.5, 554.0], [32.6, 554.0], [32.7, 555.0], [32.8, 555.0], [32.9, 555.0], [33.0, 556.0], [33.1, 556.0], [33.2, 556.0], [33.3, 557.0], [33.4, 557.0], [33.5, 558.0], [33.6, 558.0], [33.7, 558.0], [33.8, 559.0], [33.9, 559.0], [34.0, 560.0], [34.1, 560.0], [34.2, 560.0], [34.3, 561.0], [34.4, 561.0], [34.5, 562.0], [34.6, 562.0], [34.7, 562.0], [34.8, 562.0], [34.9, 563.0], [35.0, 563.0], [35.1, 564.0], [35.2, 564.0], [35.3, 564.0], [35.4, 565.0], [35.5, 565.0], [35.6, 566.0], [35.7, 566.0], [35.8, 566.0], [35.9, 566.0], [36.0, 567.0], [36.1, 567.0], [36.2, 568.0], [36.3, 568.0], [36.4, 568.0], [36.5, 569.0], [36.6, 569.0], [36.7, 569.0], [36.8, 569.0], [36.9, 570.0], [37.0, 570.0], [37.1, 570.0], [37.2, 571.0], [37.3, 571.0], [37.4, 571.0], [37.5, 572.0], [37.6, 572.0], [37.7, 572.0], [37.8, 573.0], [37.9, 573.0], [38.0, 573.0], [38.1, 574.0], [38.2, 574.0], [38.3, 575.0], [38.4, 575.0], [38.5, 575.0], [38.6, 575.0], [38.7, 576.0], [38.8, 576.0], [38.9, 577.0], [39.0, 577.0], [39.1, 577.0], [39.2, 578.0], [39.3, 578.0], [39.4, 578.0], [39.5, 579.0], [39.6, 579.0], [39.7, 579.0], [39.8, 580.0], [39.9, 580.0], [40.0, 580.0], [40.1, 581.0], [40.2, 581.0], [40.3, 582.0], [40.4, 582.0], [40.5, 582.0], [40.6, 583.0], [40.7, 583.0], [40.8, 583.0], [40.9, 584.0], [41.0, 585.0], [41.1, 585.0], [41.2, 586.0], [41.3, 586.0], [41.4, 587.0], [41.5, 587.0], [41.6, 587.0], [41.7, 588.0], [41.8, 588.0], [41.9, 588.0], [42.0, 589.0], [42.1, 589.0], [42.2, 589.0], [42.3, 589.0], [42.4, 590.0], [42.5, 590.0], [42.6, 590.0], [42.7, 591.0], [42.8, 591.0], [42.9, 592.0], [43.0, 592.0], [43.1, 592.0], [43.2, 593.0], [43.3, 593.0], [43.4, 594.0], [43.5, 594.0], [43.6, 594.0], [43.7, 595.0], [43.8, 595.0], [43.9, 595.0], [44.0, 596.0], [44.1, 596.0], [44.2, 597.0], [44.3, 597.0], [44.4, 597.0], [44.5, 597.0], [44.6, 598.0], [44.7, 598.0], [44.8, 598.0], [44.9, 599.0], [45.0, 599.0], [45.1, 600.0], [45.2, 600.0], [45.3, 600.0], [45.4, 601.0], [45.5, 601.0], [45.6, 601.0], [45.7, 602.0], [45.8, 602.0], [45.9, 603.0], [46.0, 603.0], [46.1, 604.0], [46.2, 604.0], [46.3, 604.0], [46.4, 605.0], [46.5, 605.0], [46.6, 606.0], [46.7, 606.0], [46.8, 606.0], [46.9, 607.0], [47.0, 607.0], [47.1, 608.0], [47.2, 608.0], [47.3, 609.0], [47.4, 609.0], [47.5, 609.0], [47.6, 610.0], [47.7, 610.0], [47.8, 611.0], [47.9, 611.0], [48.0, 611.0], [48.1, 612.0], [48.2, 612.0], [48.3, 612.0], [48.4, 613.0], [48.5, 613.0], [48.6, 614.0], [48.7, 614.0], [48.8, 614.0], [48.9, 615.0], [49.0, 615.0], [49.1, 615.0], [49.2, 616.0], [49.3, 616.0], [49.4, 616.0], [49.5, 617.0], [49.6, 617.0], [49.7, 617.0], [49.8, 617.0], [49.9, 618.0], [50.0, 618.0], [50.1, 619.0], [50.2, 619.0], [50.3, 619.0], [50.4, 620.0], [50.5, 620.0], [50.6, 620.0], [50.7, 621.0], [50.8, 621.0], [50.9, 621.0], [51.0, 622.0], [51.1, 622.0], [51.2, 622.0], [51.3, 623.0], [51.4, 623.0], [51.5, 623.0], [51.6, 624.0], [51.7, 624.0], [51.8, 625.0], [51.9, 625.0], [52.0, 625.0], [52.1, 625.0], [52.2, 626.0], [52.3, 626.0], [52.4, 626.0], [52.5, 626.0], [52.6, 627.0], [52.7, 627.0], [52.8, 628.0], [52.9, 628.0], [53.0, 628.0], [53.1, 629.0], [53.2, 629.0], [53.3, 629.0], [53.4, 629.0], [53.5, 630.0], [53.6, 630.0], [53.7, 630.0], [53.8, 630.0], [53.9, 631.0], [54.0, 631.0], [54.1, 631.0], [54.2, 632.0], [54.3, 632.0], [54.4, 632.0], [54.5, 633.0], [54.6, 633.0], [54.7, 633.0], [54.8, 634.0], [54.9, 634.0], [55.0, 634.0], [55.1, 635.0], [55.2, 635.0], [55.3, 635.0], [55.4, 635.0], [55.5, 636.0], [55.6, 636.0], [55.7, 636.0], [55.8, 637.0], [55.9, 637.0], [56.0, 637.0], [56.1, 638.0], [56.2, 638.0], [56.3, 638.0], [56.4, 639.0], [56.5, 639.0], [56.6, 639.0], [56.7, 640.0], [56.8, 640.0], [56.9, 641.0], [57.0, 641.0], [57.1, 641.0], [57.2, 642.0], [57.3, 642.0], [57.4, 642.0], [57.5, 643.0], [57.6, 643.0], [57.7, 644.0], [57.8, 644.0], [57.9, 644.0], [58.0, 645.0], [58.1, 645.0], [58.2, 646.0], [58.3, 646.0], [58.4, 646.0], [58.5, 646.0], [58.6, 647.0], [58.7, 647.0], [58.8, 647.0], [58.9, 648.0], [59.0, 648.0], [59.1, 648.0], [59.2, 649.0], [59.3, 649.0], [59.4, 649.0], [59.5, 650.0], [59.6, 650.0], [59.7, 650.0], [59.8, 650.0], [59.9, 651.0], [60.0, 652.0], [60.1, 652.0], [60.2, 652.0], [60.3, 653.0], [60.4, 653.0], [60.5, 653.0], [60.6, 654.0], [60.7, 654.0], [60.8, 654.0], [60.9, 655.0], [61.0, 655.0], [61.1, 655.0], [61.2, 655.0], [61.3, 656.0], [61.4, 656.0], [61.5, 656.0], [61.6, 657.0], [61.7, 657.0], [61.8, 658.0], [61.9, 658.0], [62.0, 658.0], [62.1, 659.0], [62.2, 659.0], [62.3, 660.0], [62.4, 660.0], [62.5, 660.0], [62.6, 661.0], [62.7, 661.0], [62.8, 661.0], [62.9, 662.0], [63.0, 662.0], [63.1, 663.0], [63.2, 663.0], [63.3, 663.0], [63.4, 663.0], [63.5, 664.0], [63.6, 664.0], [63.7, 665.0], [63.8, 665.0], [63.9, 665.0], [64.0, 666.0], [64.1, 666.0], [64.2, 666.0], [64.3, 666.0], [64.4, 667.0], [64.5, 667.0], [64.6, 668.0], [64.7, 668.0], [64.8, 668.0], [64.9, 669.0], [65.0, 669.0], [65.1, 669.0], [65.2, 669.0], [65.3, 670.0], [65.4, 670.0], [65.5, 671.0], [65.6, 671.0], [65.7, 671.0], [65.8, 672.0], [65.9, 672.0], [66.0, 672.0], [66.1, 673.0], [66.2, 673.0], [66.3, 673.0], [66.4, 674.0], [66.5, 674.0], [66.6, 674.0], [66.7, 675.0], [66.8, 675.0], [66.9, 675.0], [67.0, 676.0], [67.1, 676.0], [67.2, 676.0], [67.3, 677.0], [67.4, 677.0], [67.5, 677.0], [67.6, 677.0], [67.7, 678.0], [67.8, 678.0], [67.9, 678.0], [68.0, 679.0], [68.1, 679.0], [68.2, 679.0], [68.3, 680.0], [68.4, 680.0], [68.5, 680.0], [68.6, 681.0], [68.7, 681.0], [68.8, 681.0], [68.9, 681.0], [69.0, 682.0], [69.1, 682.0], [69.2, 683.0], [69.3, 683.0], [69.4, 684.0], [69.5, 684.0], [69.6, 684.0], [69.7, 685.0], [69.8, 685.0], [69.9, 685.0], [70.0, 686.0], [70.1, 686.0], [70.2, 686.0], [70.3, 687.0], [70.4, 687.0], [70.5, 688.0], [70.6, 688.0], [70.7, 688.0], [70.8, 689.0], [70.9, 689.0], [71.0, 689.0], [71.1, 690.0], [71.2, 690.0], [71.3, 690.0], [71.4, 690.0], [71.5, 691.0], [71.6, 691.0], [71.7, 692.0], [71.8, 692.0], [71.9, 692.0], [72.0, 693.0], [72.1, 693.0], [72.2, 693.0], [72.3, 693.0], [72.4, 694.0], [72.5, 694.0], [72.6, 694.0], [72.7, 694.0], [72.8, 695.0], [72.9, 695.0], [73.0, 696.0], [73.1, 696.0], [73.2, 696.0], [73.3, 696.0], [73.4, 697.0], [73.5, 697.0], [73.6, 697.0], [73.7, 698.0], [73.8, 698.0], [73.9, 699.0], [74.0, 699.0], [74.1, 699.0], [74.2, 699.0], [74.3, 700.0], [74.4, 700.0], [74.5, 701.0], [74.6, 701.0], [74.7, 701.0], [74.8, 702.0], [74.9, 702.0], [75.0, 702.0], [75.1, 703.0], [75.2, 703.0], [75.3, 703.0], [75.4, 704.0], [75.5, 704.0], [75.6, 704.0], [75.7, 704.0], [75.8, 705.0], [75.9, 705.0], [76.0, 705.0], [76.1, 706.0], [76.2, 706.0], [76.3, 707.0], [76.4, 707.0], [76.5, 707.0], [76.6, 708.0], [76.7, 708.0], [76.8, 708.0], [76.9, 709.0], [77.0, 709.0], [77.1, 709.0], [77.2, 710.0], [77.3, 710.0], [77.4, 710.0], [77.5, 710.0], [77.6, 710.0], [77.7, 711.0], [77.8, 711.0], [77.9, 711.0], [78.0, 712.0], [78.1, 712.0], [78.2, 712.0], [78.3, 712.0], [78.4, 712.0], [78.5, 713.0], [78.6, 713.0], [78.7, 713.0], [78.8, 713.0], [78.9, 714.0], [79.0, 714.0], [79.1, 714.0], [79.2, 715.0], [79.3, 715.0], [79.4, 715.0], [79.5, 716.0], [79.6, 716.0], [79.7, 716.0], [79.8, 716.0], [79.9, 717.0], [80.0, 717.0], [80.1, 717.0], [80.2, 718.0], [80.3, 719.0], [80.4, 719.0], [80.5, 719.0], [80.6, 719.0], [80.7, 720.0], [80.8, 720.0], [80.9, 721.0], [81.0, 721.0], [81.1, 721.0], [81.2, 722.0], [81.3, 722.0], [81.4, 722.0], [81.5, 723.0], [81.6, 723.0], [81.7, 724.0], [81.8, 724.0], [81.9, 724.0], [82.0, 725.0], [82.1, 725.0], [82.2, 725.0], [82.3, 726.0], [82.4, 726.0], [82.5, 727.0], [82.6, 727.0], [82.7, 727.0], [82.8, 728.0], [82.9, 728.0], [83.0, 729.0], [83.1, 729.0], [83.2, 729.0], [83.3, 730.0], [83.4, 730.0], [83.5, 731.0], [83.6, 731.0], [83.7, 731.0], [83.8, 732.0], [83.9, 732.0], [84.0, 733.0], [84.1, 733.0], [84.2, 734.0], [84.3, 734.0], [84.4, 735.0], [84.5, 735.0], [84.6, 735.0], [84.7, 736.0], [84.8, 737.0], [84.9, 737.0], [85.0, 738.0], [85.1, 738.0], [85.2, 738.0], [85.3, 739.0], [85.4, 739.0], [85.5, 740.0], [85.6, 740.0], [85.7, 741.0], [85.8, 741.0], [85.9, 742.0], [86.0, 742.0], [86.1, 743.0], [86.2, 743.0], [86.3, 744.0], [86.4, 744.0], [86.5, 744.0], [86.6, 745.0], [86.7, 745.0], [86.8, 746.0], [86.9, 746.0], [87.0, 747.0], [87.1, 747.0], [87.2, 748.0], [87.3, 748.0], [87.4, 749.0], [87.5, 749.0], [87.6, 749.0], [87.7, 750.0], [87.8, 750.0], [87.9, 751.0], [88.0, 751.0], [88.1, 752.0], [88.2, 752.0], [88.3, 753.0], [88.4, 753.0], [88.5, 754.0], [88.6, 754.0], [88.7, 755.0], [88.8, 755.0], [88.9, 756.0], [89.0, 757.0], [89.1, 757.0], [89.2, 757.0], [89.3, 758.0], [89.4, 758.0], [89.5, 758.0], [89.6, 759.0], [89.7, 759.0], [89.8, 759.0], [89.9, 760.0], [90.0, 761.0], [90.1, 761.0], [90.2, 762.0], [90.3, 763.0], [90.4, 763.0], [90.5, 764.0], [90.6, 766.0], [90.7, 766.0], [90.8, 767.0], [90.9, 768.0], [91.0, 769.0], [91.1, 769.0], [91.2, 770.0], [91.3, 771.0], [91.4, 771.0], [91.5, 773.0], [91.6, 774.0], [91.7, 774.0], [91.8, 775.0], [91.9, 776.0], [92.0, 778.0], [92.1, 778.0], [92.2, 780.0], [92.3, 781.0], [92.4, 783.0], [92.5, 784.0], [92.6, 785.0], [92.7, 786.0], [92.8, 787.0], [92.9, 788.0], [93.0, 788.0], [93.1, 789.0], [93.2, 790.0], [93.3, 791.0], [93.4, 791.0], [93.5, 792.0], [93.6, 794.0], [93.7, 794.0], [93.8, 795.0], [93.9, 796.0], [94.0, 797.0], [94.1, 797.0], [94.2, 798.0], [94.3, 798.0], [94.4, 799.0], [94.5, 800.0], [94.6, 800.0], [94.7, 801.0], [94.8, 801.0], [94.9, 802.0], [95.0, 803.0], [95.1, 804.0], [95.2, 804.0], [95.3, 805.0], [95.4, 806.0], [95.5, 808.0], [95.6, 809.0], [95.7, 810.0], [95.8, 811.0], [95.9, 812.0], [96.0, 813.0], [96.1, 814.0], [96.2, 815.0], [96.3, 816.0], [96.4, 817.0], [96.5, 818.0], [96.6, 819.0], [96.7, 821.0], [96.8, 823.0], [96.9, 823.0], [97.0, 827.0], [97.1, 828.0], [97.2, 830.0], [97.3, 832.0], [97.4, 836.0], [97.5, 839.0], [97.6, 841.0], [97.7, 845.0], [97.8, 847.0], [97.9, 851.0], [98.0, 853.0], [98.1, 855.0], [98.2, 858.0], [98.3, 861.0], [98.4, 865.0], [98.5, 866.0], [98.6, 870.0], [98.7, 873.0], [98.8, 877.0], [98.9, 880.0], [99.0, 884.0], [99.1, 893.0], [99.2, 901.0], [99.3, 906.0], [99.4, 912.0], [99.5, 936.0], [99.6, 1002.0], [99.7, 1067.0], [99.8, 1109.0], [99.9, 1155.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2749.0, "series": [{"data": [[0.0, 11.0], [600.0, 2749.0], [700.0, 1910.0], [200.0, 84.0], [800.0, 443.0], [900.0, 39.0], [1000.0, 19.0], [1100.0, 15.0], [300.0, 177.0], [1200.0, 2.0], [1300.0, 2.0], [400.0, 1640.0], [100.0, 60.0], [500.0, 2282.0], [2000.0, 1.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7442.0, "series": [{"data": [[0.0, 1991.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 7442.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 1.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 39.35087719298245, "minX": 1.7968386E12, "maxY": 50.0, "series": [{"data": [[1.7968386E12, 47.82831257078135], [1.79683872E12, 39.35087719298245], [1.79683866E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683872E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 179.1764705882353, "minX": 4.0, "maxY": 972.2857142857143, "series": [{"data": [[32.0, 554.8947368421053], [33.0, 396.72222222222223], [34.0, 452.5], [35.0, 573.375], [36.0, 583.0769230769231], [37.0, 755.125], [38.0, 657.1578947368421], [39.0, 576.3529411764707], [40.0, 456.46666666666664], [41.0, 497.0833333333333], [42.0, 580.2666666666667], [43.0, 607.6666666666666], [44.0, 603.75], [45.0, 582.05], [46.0, 670.6363636363636], [47.0, 640.2500000000001], [48.0, 731.0], [49.0, 818.0000000000001], [50.0, 618.402579921481], [4.0, 414.25], [5.0, 421.0], [6.0, 437.0], [7.0, 462.0], [8.0, 265.3333333333333], [9.0, 249.66666666666669], [10.0, 879.6], [11.0, 228.81250000000006], [12.0, 179.1764705882353], [13.0, 213.75], [14.0, 281.7857142857143], [15.0, 246.33333333333334], [16.0, 331.55555555555554], [17.0, 364.8], [18.0, 289.3076923076923], [19.0, 301.42857142857144], [20.0, 266.3529411764706], [21.0, 283.3333333333333], [22.0, 410.2727272727273], [23.0, 343.77777777777777], [24.0, 219.50000000000003], [25.0, 229.09999999999997], [26.0, 387.3333333333333], [27.0, 505.25], [28.0, 627.1428571428571], [29.0, 972.2857142857143], [30.0, 878.25], [31.0, 754.7272727272727]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.85499258002946, 610.0016959932155]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 338.2, "minX": 1.7968386E12, "maxY": 22627.633333333335, "series": [{"data": [[1.7968386E12, 20367.283333333333], [1.79683872E12, 525.9333333333333], [1.79683866E12, 22627.633333333335]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968386E12, 13097.833333333334], [1.79683872E12, 338.2], [1.79683866E12, 14551.5]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683872E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 503.5087719298244, "minX": 1.7968386E12, "maxY": 611.7936799184505, "series": [{"data": [[1.7968386E12, 610.7605889014732], [1.79683872E12, 503.5087719298244], [1.79683866E12, 611.7936799184505]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683872E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 503.49999999999983, "minX": 1.7968386E12, "maxY": 611.7814475025492, "series": [{"data": [[1.7968386E12, 610.7349943374853], [1.79683872E12, 503.49999999999983], [1.79683866E12, 611.7814475025492]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683872E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968386E12, "maxY": 4.810192525481334, "series": [{"data": [[1.7968386E12, 4.810192525481334], [1.79683872E12, 0.0], [1.79683866E12, 4.16778797145771]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683872E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 69.0, "minX": 1.7968386E12, "maxY": 2008.0, "series": [{"data": [[1.7968386E12, 2008.0], [1.79683872E12, 638.0], [1.79683866E12, 1332.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968386E12, 794.0], [1.79683872E12, 625.5], [1.79683866E12, 742.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968386E12, 905.6800000000003], [1.79683872E12, 637.4], [1.79683866E12, 866.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968386E12, 817.1999999999998], [1.79683872E12, 630.0], [1.79683866E12, 765.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968386E12, 69.0], [1.79683872E12, 404.0], [1.79683866E12, 342.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968386E12, 613.0], [1.79683872E12, 448.0], [1.79683866E12, 622.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683872E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 120.5, "minX": 2.0, "maxY": 859.5, "series": [{"data": [[2.0, 336.5], [4.0, 413.5], [38.0, 120.5], [47.0, 679.0], [51.0, 253.0], [53.0, 492.0], [59.0, 593.5], [58.0, 859.5], [61.0, 710.0], [63.0, 732.5], [62.0, 775.0], [64.0, 600.0], [65.0, 779.0], [66.0, 727.0], [67.0, 691.0], [71.0, 726.0], [70.0, 629.5], [69.0, 694.0], [74.0, 669.5], [73.0, 658.0], [75.0, 704.0], [72.0, 671.0], [78.0, 687.5], [79.0, 650.0], [76.0, 577.0], [77.0, 617.0], [80.0, 683.0], [81.0, 579.5], [82.0, 574.5], [83.0, 597.5], [87.0, 615.5], [85.0, 604.0], [84.0, 544.5], [86.0, 580.5], [90.0, 601.0], [89.0, 537.0], [92.0, 560.5], [94.0, 549.0], [93.0, 562.5], [99.0, 485.0], [96.0, 529.0], [100.0, 474.5], [101.0, 414.0], [103.0, 478.0], [107.0, 485.0], [104.0, 529.5], [109.0, 446.0], [110.0, 452.0], [113.0, 458.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 113.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 120.5, "minX": 2.0, "maxY": 859.5, "series": [{"data": [[2.0, 332.5], [4.0, 413.5], [38.0, 120.5], [47.0, 678.0], [51.0, 253.0], [53.0, 492.0], [59.0, 593.5], [58.0, 859.5], [61.0, 710.0], [63.0, 732.5], [62.0, 775.0], [64.0, 600.0], [65.0, 779.0], [66.0, 727.0], [67.0, 690.5], [71.0, 726.0], [70.0, 629.5], [69.0, 694.0], [74.0, 669.5], [73.0, 658.0], [75.0, 704.0], [72.0, 671.0], [78.0, 687.5], [79.0, 650.0], [76.0, 577.0], [77.0, 617.0], [80.0, 683.0], [81.0, 579.5], [82.0, 574.5], [83.0, 597.5], [87.0, 615.5], [85.0, 604.0], [84.0, 544.5], [86.0, 580.5], [90.0, 601.0], [89.0, 537.0], [92.0, 560.5], [94.0, 549.0], [93.0, 562.5], [99.0, 485.0], [96.0, 529.0], [100.0, 474.5], [101.0, 414.0], [103.0, 478.0], [107.0, 485.0], [104.0, 529.5], [109.0, 446.0], [110.0, 452.0], [113.0, 458.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 113.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 1.0666666666666667, "minX": 1.7968386E12, "maxY": 81.75, "series": [{"data": [[1.7968386E12, 74.41666666666667], [1.79683872E12, 1.0666666666666667], [1.79683866E12, 81.75]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683872E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 1.9, "minX": 1.7968386E12, "maxY": 81.75, "series": [{"data": [[1.7968386E12, 73.58333333333333], [1.79683872E12, 1.9], [1.79683866E12, 81.75]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683872E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 1.9, "minX": 1.7968386E12, "maxY": 81.75, "series": [{"data": [[1.7968386E12, 73.58333333333333], [1.79683872E12, 1.9], [1.79683866E12, 81.75]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683872E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 1.9, "minX": 1.7968386E12, "maxY": 81.75, "series": [{"data": [[1.7968386E12, 73.58333333333333], [1.79683872E12, 1.9], [1.79683866E12, 81.75]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683872E12, "title": "Total Transactions Per Second"}},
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

