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
        data: {"result": {"minY": 61.0, "minX": 0.0, "maxY": 1575.0, "series": [{"data": [[0.0, 61.0], [0.1, 101.0], [0.2, 112.0], [0.3, 125.0], [0.4, 133.0], [0.5, 139.0], [0.6, 149.0], [0.7, 154.0], [0.8, 158.0], [0.9, 163.0], [1.0, 169.0], [1.1, 172.0], [1.2, 176.0], [1.3, 181.0], [1.4, 186.0], [1.5, 191.0], [1.6, 195.0], [1.7, 201.0], [1.8, 205.0], [1.9, 212.0], [2.0, 224.0], [2.1, 230.0], [2.2, 235.0], [2.3, 240.0], [2.4, 246.0], [2.5, 255.0], [2.6, 264.0], [2.7, 268.0], [2.8, 273.0], [2.9, 295.0], [3.0, 314.0], [3.1, 330.0], [3.2, 335.0], [3.3, 341.0], [3.4, 345.0], [3.5, 353.0], [3.6, 355.0], [3.7, 358.0], [3.8, 361.0], [3.9, 365.0], [4.0, 368.0], [4.1, 372.0], [4.2, 375.0], [4.3, 378.0], [4.4, 380.0], [4.5, 384.0], [4.6, 386.0], [4.7, 388.0], [4.8, 389.0], [4.9, 391.0], [5.0, 392.0], [5.1, 394.0], [5.2, 396.0], [5.3, 397.0], [5.4, 398.0], [5.5, 399.0], [5.6, 400.0], [5.7, 402.0], [5.8, 404.0], [5.9, 405.0], [6.0, 406.0], [6.1, 407.0], [6.2, 408.0], [6.3, 409.0], [6.4, 410.0], [6.5, 411.0], [6.6, 412.0], [6.7, 413.0], [6.8, 414.0], [6.9, 414.0], [7.0, 415.0], [7.1, 416.0], [7.2, 417.0], [7.3, 418.0], [7.4, 419.0], [7.5, 420.0], [7.6, 421.0], [7.7, 423.0], [7.8, 424.0], [7.9, 424.0], [8.0, 425.0], [8.1, 426.0], [8.2, 426.0], [8.3, 427.0], [8.4, 427.0], [8.5, 428.0], [8.6, 429.0], [8.7, 430.0], [8.8, 430.0], [8.9, 431.0], [9.0, 431.0], [9.1, 432.0], [9.2, 432.0], [9.3, 433.0], [9.4, 433.0], [9.5, 434.0], [9.6, 434.0], [9.7, 435.0], [9.8, 436.0], [9.9, 436.0], [10.0, 437.0], [10.1, 437.0], [10.2, 438.0], [10.3, 439.0], [10.4, 439.0], [10.5, 440.0], [10.6, 440.0], [10.7, 441.0], [10.8, 441.0], [10.9, 441.0], [11.0, 442.0], [11.1, 443.0], [11.2, 443.0], [11.3, 444.0], [11.4, 444.0], [11.5, 445.0], [11.6, 446.0], [11.7, 446.0], [11.8, 447.0], [11.9, 448.0], [12.0, 448.0], [12.1, 449.0], [12.2, 449.0], [12.3, 450.0], [12.4, 450.0], [12.5, 451.0], [12.6, 452.0], [12.7, 452.0], [12.8, 453.0], [12.9, 453.0], [13.0, 454.0], [13.1, 454.0], [13.2, 454.0], [13.3, 455.0], [13.4, 456.0], [13.5, 456.0], [13.6, 457.0], [13.7, 458.0], [13.8, 458.0], [13.9, 459.0], [14.0, 459.0], [14.1, 460.0], [14.2, 461.0], [14.3, 461.0], [14.4, 462.0], [14.5, 462.0], [14.6, 463.0], [14.7, 464.0], [14.8, 464.0], [14.9, 465.0], [15.0, 465.0], [15.1, 466.0], [15.2, 466.0], [15.3, 466.0], [15.4, 467.0], [15.5, 467.0], [15.6, 468.0], [15.7, 468.0], [15.8, 469.0], [15.9, 469.0], [16.0, 470.0], [16.1, 470.0], [16.2, 470.0], [16.3, 471.0], [16.4, 471.0], [16.5, 471.0], [16.6, 472.0], [16.7, 473.0], [16.8, 473.0], [16.9, 474.0], [17.0, 475.0], [17.1, 475.0], [17.2, 476.0], [17.3, 476.0], [17.4, 477.0], [17.5, 477.0], [17.6, 478.0], [17.7, 478.0], [17.8, 479.0], [17.9, 479.0], [18.0, 480.0], [18.1, 480.0], [18.2, 481.0], [18.3, 481.0], [18.4, 481.0], [18.5, 482.0], [18.6, 483.0], [18.7, 484.0], [18.8, 484.0], [18.9, 485.0], [19.0, 486.0], [19.1, 487.0], [19.2, 488.0], [19.3, 488.0], [19.4, 489.0], [19.5, 489.0], [19.6, 490.0], [19.7, 490.0], [19.8, 491.0], [19.9, 491.0], [20.0, 492.0], [20.1, 492.0], [20.2, 493.0], [20.3, 493.0], [20.4, 494.0], [20.5, 494.0], [20.6, 495.0], [20.7, 496.0], [20.8, 496.0], [20.9, 497.0], [21.0, 497.0], [21.1, 498.0], [21.2, 498.0], [21.3, 499.0], [21.4, 499.0], [21.5, 500.0], [21.6, 500.0], [21.7, 501.0], [21.8, 501.0], [21.9, 502.0], [22.0, 503.0], [22.1, 503.0], [22.2, 504.0], [22.3, 504.0], [22.4, 505.0], [22.5, 505.0], [22.6, 505.0], [22.7, 506.0], [22.8, 506.0], [22.9, 507.0], [23.0, 507.0], [23.1, 508.0], [23.2, 508.0], [23.3, 509.0], [23.4, 509.0], [23.5, 509.0], [23.6, 510.0], [23.7, 510.0], [23.8, 511.0], [23.9, 512.0], [24.0, 512.0], [24.1, 512.0], [24.2, 513.0], [24.3, 513.0], [24.4, 514.0], [24.5, 514.0], [24.6, 514.0], [24.7, 515.0], [24.8, 516.0], [24.9, 516.0], [25.0, 516.0], [25.1, 517.0], [25.2, 517.0], [25.3, 518.0], [25.4, 518.0], [25.5, 519.0], [25.6, 520.0], [25.7, 520.0], [25.8, 521.0], [25.9, 521.0], [26.0, 521.0], [26.1, 521.0], [26.2, 522.0], [26.3, 523.0], [26.4, 524.0], [26.5, 524.0], [26.6, 524.0], [26.7, 525.0], [26.8, 525.0], [26.9, 526.0], [27.0, 527.0], [27.1, 527.0], [27.2, 528.0], [27.3, 528.0], [27.4, 529.0], [27.5, 530.0], [27.6, 530.0], [27.7, 531.0], [27.8, 531.0], [27.9, 532.0], [28.0, 532.0], [28.1, 533.0], [28.2, 533.0], [28.3, 534.0], [28.4, 534.0], [28.5, 534.0], [28.6, 535.0], [28.7, 535.0], [28.8, 536.0], [28.9, 536.0], [29.0, 537.0], [29.1, 537.0], [29.2, 538.0], [29.3, 538.0], [29.4, 538.0], [29.5, 539.0], [29.6, 539.0], [29.7, 540.0], [29.8, 540.0], [29.9, 540.0], [30.0, 541.0], [30.1, 541.0], [30.2, 541.0], [30.3, 542.0], [30.4, 542.0], [30.5, 543.0], [30.6, 543.0], [30.7, 544.0], [30.8, 544.0], [30.9, 544.0], [31.0, 545.0], [31.1, 545.0], [31.2, 545.0], [31.3, 546.0], [31.4, 547.0], [31.5, 547.0], [31.6, 547.0], [31.7, 548.0], [31.8, 548.0], [31.9, 549.0], [32.0, 549.0], [32.1, 549.0], [32.2, 550.0], [32.3, 550.0], [32.4, 551.0], [32.5, 551.0], [32.6, 552.0], [32.7, 552.0], [32.8, 553.0], [32.9, 553.0], [33.0, 554.0], [33.1, 554.0], [33.2, 555.0], [33.3, 555.0], [33.4, 556.0], [33.5, 556.0], [33.6, 557.0], [33.7, 557.0], [33.8, 558.0], [33.9, 558.0], [34.0, 559.0], [34.1, 559.0], [34.2, 560.0], [34.3, 561.0], [34.4, 561.0], [34.5, 562.0], [34.6, 562.0], [34.7, 563.0], [34.8, 564.0], [34.9, 564.0], [35.0, 565.0], [35.1, 565.0], [35.2, 566.0], [35.3, 566.0], [35.4, 567.0], [35.5, 567.0], [35.6, 567.0], [35.7, 568.0], [35.8, 568.0], [35.9, 568.0], [36.0, 569.0], [36.1, 569.0], [36.2, 569.0], [36.3, 570.0], [36.4, 570.0], [36.5, 571.0], [36.6, 571.0], [36.7, 572.0], [36.8, 572.0], [36.9, 573.0], [37.0, 573.0], [37.1, 574.0], [37.2, 574.0], [37.3, 574.0], [37.4, 575.0], [37.5, 575.0], [37.6, 576.0], [37.7, 576.0], [37.8, 577.0], [37.9, 577.0], [38.0, 578.0], [38.1, 578.0], [38.2, 578.0], [38.3, 579.0], [38.4, 579.0], [38.5, 580.0], [38.6, 580.0], [38.7, 580.0], [38.8, 581.0], [38.9, 581.0], [39.0, 582.0], [39.1, 583.0], [39.2, 583.0], [39.3, 583.0], [39.4, 583.0], [39.5, 584.0], [39.6, 584.0], [39.7, 585.0], [39.8, 585.0], [39.9, 585.0], [40.0, 585.0], [40.1, 586.0], [40.2, 586.0], [40.3, 586.0], [40.4, 587.0], [40.5, 587.0], [40.6, 587.0], [40.7, 588.0], [40.8, 588.0], [40.9, 588.0], [41.0, 589.0], [41.1, 589.0], [41.2, 590.0], [41.3, 590.0], [41.4, 590.0], [41.5, 591.0], [41.6, 591.0], [41.7, 591.0], [41.8, 592.0], [41.9, 592.0], [42.0, 592.0], [42.1, 593.0], [42.2, 593.0], [42.3, 593.0], [42.4, 594.0], [42.5, 594.0], [42.6, 595.0], [42.7, 595.0], [42.8, 595.0], [42.9, 596.0], [43.0, 596.0], [43.1, 597.0], [43.2, 597.0], [43.3, 598.0], [43.4, 598.0], [43.5, 598.0], [43.6, 599.0], [43.7, 599.0], [43.8, 599.0], [43.9, 600.0], [44.0, 600.0], [44.1, 601.0], [44.2, 601.0], [44.3, 601.0], [44.4, 601.0], [44.5, 602.0], [44.6, 602.0], [44.7, 603.0], [44.8, 604.0], [44.9, 604.0], [45.0, 605.0], [45.1, 605.0], [45.2, 606.0], [45.3, 606.0], [45.4, 606.0], [45.5, 607.0], [45.6, 607.0], [45.7, 607.0], [45.8, 608.0], [45.9, 609.0], [46.0, 610.0], [46.1, 610.0], [46.2, 610.0], [46.3, 610.0], [46.4, 611.0], [46.5, 611.0], [46.6, 612.0], [46.7, 612.0], [46.8, 613.0], [46.9, 613.0], [47.0, 614.0], [47.1, 614.0], [47.2, 615.0], [47.3, 615.0], [47.4, 616.0], [47.5, 616.0], [47.6, 617.0], [47.7, 617.0], [47.8, 618.0], [47.9, 618.0], [48.0, 619.0], [48.1, 620.0], [48.2, 620.0], [48.3, 621.0], [48.4, 621.0], [48.5, 622.0], [48.6, 622.0], [48.7, 623.0], [48.8, 623.0], [48.9, 624.0], [49.0, 624.0], [49.1, 625.0], [49.2, 625.0], [49.3, 626.0], [49.4, 626.0], [49.5, 627.0], [49.6, 627.0], [49.7, 628.0], [49.8, 628.0], [49.9, 629.0], [50.0, 629.0], [50.1, 630.0], [50.2, 630.0], [50.3, 631.0], [50.4, 631.0], [50.5, 632.0], [50.6, 632.0], [50.7, 633.0], [50.8, 633.0], [50.9, 634.0], [51.0, 634.0], [51.1, 634.0], [51.2, 635.0], [51.3, 635.0], [51.4, 636.0], [51.5, 636.0], [51.6, 637.0], [51.7, 638.0], [51.8, 638.0], [51.9, 638.0], [52.0, 639.0], [52.1, 639.0], [52.2, 640.0], [52.3, 640.0], [52.4, 641.0], [52.5, 641.0], [52.6, 642.0], [52.7, 642.0], [52.8, 643.0], [52.9, 643.0], [53.0, 644.0], [53.1, 644.0], [53.2, 645.0], [53.3, 645.0], [53.4, 646.0], [53.5, 646.0], [53.6, 646.0], [53.7, 647.0], [53.8, 647.0], [53.9, 648.0], [54.0, 649.0], [54.1, 649.0], [54.2, 649.0], [54.3, 650.0], [54.4, 650.0], [54.5, 650.0], [54.6, 651.0], [54.7, 651.0], [54.8, 652.0], [54.9, 652.0], [55.0, 653.0], [55.1, 653.0], [55.2, 653.0], [55.3, 654.0], [55.4, 654.0], [55.5, 654.0], [55.6, 654.0], [55.7, 655.0], [55.8, 655.0], [55.9, 656.0], [56.0, 656.0], [56.1, 656.0], [56.2, 657.0], [56.3, 658.0], [56.4, 658.0], [56.5, 658.0], [56.6, 659.0], [56.7, 659.0], [56.8, 659.0], [56.9, 660.0], [57.0, 660.0], [57.1, 661.0], [57.2, 661.0], [57.3, 661.0], [57.4, 662.0], [57.5, 662.0], [57.6, 663.0], [57.7, 663.0], [57.8, 664.0], [57.9, 664.0], [58.0, 665.0], [58.1, 665.0], [58.2, 666.0], [58.3, 666.0], [58.4, 667.0], [58.5, 667.0], [58.6, 668.0], [58.7, 668.0], [58.8, 668.0], [58.9, 669.0], [59.0, 669.0], [59.1, 670.0], [59.2, 670.0], [59.3, 670.0], [59.4, 670.0], [59.5, 671.0], [59.6, 671.0], [59.7, 672.0], [59.8, 672.0], [59.9, 673.0], [60.0, 673.0], [60.1, 674.0], [60.2, 674.0], [60.3, 675.0], [60.4, 675.0], [60.5, 675.0], [60.6, 676.0], [60.7, 676.0], [60.8, 676.0], [60.9, 676.0], [61.0, 677.0], [61.1, 677.0], [61.2, 677.0], [61.3, 678.0], [61.4, 678.0], [61.5, 678.0], [61.6, 679.0], [61.7, 679.0], [61.8, 679.0], [61.9, 680.0], [62.0, 680.0], [62.1, 680.0], [62.2, 681.0], [62.3, 681.0], [62.4, 681.0], [62.5, 682.0], [62.6, 682.0], [62.7, 683.0], [62.8, 683.0], [62.9, 683.0], [63.0, 684.0], [63.1, 684.0], [63.2, 684.0], [63.3, 685.0], [63.4, 685.0], [63.5, 685.0], [63.6, 686.0], [63.7, 686.0], [63.8, 686.0], [63.9, 687.0], [64.0, 687.0], [64.1, 688.0], [64.2, 688.0], [64.3, 689.0], [64.4, 689.0], [64.5, 690.0], [64.6, 690.0], [64.7, 690.0], [64.8, 691.0], [64.9, 691.0], [65.0, 692.0], [65.1, 692.0], [65.2, 692.0], [65.3, 693.0], [65.4, 693.0], [65.5, 694.0], [65.6, 694.0], [65.7, 695.0], [65.8, 695.0], [65.9, 696.0], [66.0, 696.0], [66.1, 697.0], [66.2, 697.0], [66.3, 697.0], [66.4, 698.0], [66.5, 698.0], [66.6, 698.0], [66.7, 699.0], [66.8, 699.0], [66.9, 700.0], [67.0, 700.0], [67.1, 701.0], [67.2, 701.0], [67.3, 701.0], [67.4, 702.0], [67.5, 702.0], [67.6, 703.0], [67.7, 703.0], [67.8, 703.0], [67.9, 704.0], [68.0, 704.0], [68.1, 704.0], [68.2, 705.0], [68.3, 705.0], [68.4, 705.0], [68.5, 706.0], [68.6, 706.0], [68.7, 707.0], [68.8, 707.0], [68.9, 707.0], [69.0, 708.0], [69.1, 708.0], [69.2, 708.0], [69.3, 709.0], [69.4, 709.0], [69.5, 709.0], [69.6, 710.0], [69.7, 710.0], [69.8, 710.0], [69.9, 711.0], [70.0, 711.0], [70.1, 711.0], [70.2, 712.0], [70.3, 712.0], [70.4, 712.0], [70.5, 713.0], [70.6, 713.0], [70.7, 714.0], [70.8, 714.0], [70.9, 714.0], [71.0, 715.0], [71.1, 715.0], [71.2, 715.0], [71.3, 715.0], [71.4, 716.0], [71.5, 716.0], [71.6, 717.0], [71.7, 717.0], [71.8, 717.0], [71.9, 718.0], [72.0, 718.0], [72.1, 719.0], [72.2, 719.0], [72.3, 719.0], [72.4, 720.0], [72.5, 720.0], [72.6, 720.0], [72.7, 721.0], [72.8, 721.0], [72.9, 721.0], [73.0, 722.0], [73.1, 722.0], [73.2, 723.0], [73.3, 723.0], [73.4, 723.0], [73.5, 724.0], [73.6, 724.0], [73.7, 725.0], [73.8, 725.0], [73.9, 725.0], [74.0, 726.0], [74.1, 726.0], [74.2, 727.0], [74.3, 727.0], [74.4, 727.0], [74.5, 728.0], [74.6, 728.0], [74.7, 729.0], [74.8, 729.0], [74.9, 729.0], [75.0, 730.0], [75.1, 730.0], [75.2, 731.0], [75.3, 731.0], [75.4, 732.0], [75.5, 732.0], [75.6, 733.0], [75.7, 733.0], [75.8, 733.0], [75.9, 734.0], [76.0, 734.0], [76.1, 735.0], [76.2, 735.0], [76.3, 735.0], [76.4, 736.0], [76.5, 736.0], [76.6, 737.0], [76.7, 737.0], [76.8, 737.0], [76.9, 738.0], [77.0, 738.0], [77.1, 738.0], [77.2, 739.0], [77.3, 739.0], [77.4, 740.0], [77.5, 740.0], [77.6, 740.0], [77.7, 741.0], [77.8, 741.0], [77.9, 741.0], [78.0, 742.0], [78.1, 742.0], [78.2, 743.0], [78.3, 743.0], [78.4, 744.0], [78.5, 744.0], [78.6, 745.0], [78.7, 745.0], [78.8, 746.0], [78.9, 746.0], [79.0, 747.0], [79.1, 747.0], [79.2, 748.0], [79.3, 749.0], [79.4, 749.0], [79.5, 750.0], [79.6, 750.0], [79.7, 750.0], [79.8, 751.0], [79.9, 752.0], [80.0, 752.0], [80.1, 753.0], [80.2, 753.0], [80.3, 753.0], [80.4, 754.0], [80.5, 754.0], [80.6, 755.0], [80.7, 755.0], [80.8, 756.0], [80.9, 756.0], [81.0, 757.0], [81.1, 757.0], [81.2, 758.0], [81.3, 759.0], [81.4, 760.0], [81.5, 760.0], [81.6, 761.0], [81.7, 761.0], [81.8, 762.0], [81.9, 763.0], [82.0, 763.0], [82.1, 764.0], [82.2, 764.0], [82.3, 765.0], [82.4, 765.0], [82.5, 766.0], [82.6, 766.0], [82.7, 767.0], [82.8, 768.0], [82.9, 769.0], [83.0, 769.0], [83.1, 770.0], [83.2, 770.0], [83.3, 771.0], [83.4, 771.0], [83.5, 772.0], [83.6, 772.0], [83.7, 773.0], [83.8, 773.0], [83.9, 774.0], [84.0, 774.0], [84.1, 775.0], [84.2, 776.0], [84.3, 776.0], [84.4, 777.0], [84.5, 777.0], [84.6, 778.0], [84.7, 779.0], [84.8, 779.0], [84.9, 780.0], [85.0, 781.0], [85.1, 781.0], [85.2, 782.0], [85.3, 783.0], [85.4, 784.0], [85.5, 785.0], [85.6, 785.0], [85.7, 786.0], [85.8, 787.0], [85.9, 788.0], [86.0, 789.0], [86.1, 789.0], [86.2, 790.0], [86.3, 790.0], [86.4, 791.0], [86.5, 791.0], [86.6, 792.0], [86.7, 793.0], [86.8, 794.0], [86.9, 795.0], [87.0, 796.0], [87.1, 796.0], [87.2, 797.0], [87.3, 798.0], [87.4, 798.0], [87.5, 799.0], [87.6, 800.0], [87.7, 801.0], [87.8, 802.0], [87.9, 802.0], [88.0, 803.0], [88.1, 804.0], [88.2, 804.0], [88.3, 804.0], [88.4, 806.0], [88.5, 807.0], [88.6, 807.0], [88.7, 808.0], [88.8, 809.0], [88.9, 809.0], [89.0, 810.0], [89.1, 810.0], [89.2, 811.0], [89.3, 812.0], [89.4, 813.0], [89.5, 815.0], [89.6, 815.0], [89.7, 816.0], [89.8, 817.0], [89.9, 818.0], [90.0, 818.0], [90.1, 819.0], [90.2, 820.0], [90.3, 821.0], [90.4, 821.0], [90.5, 822.0], [90.6, 823.0], [90.7, 824.0], [90.8, 825.0], [90.9, 827.0], [91.0, 827.0], [91.1, 828.0], [91.2, 829.0], [91.3, 830.0], [91.4, 832.0], [91.5, 832.0], [91.6, 834.0], [91.7, 835.0], [91.8, 837.0], [91.9, 838.0], [92.0, 839.0], [92.1, 841.0], [92.2, 843.0], [92.3, 844.0], [92.4, 845.0], [92.5, 847.0], [92.6, 849.0], [92.7, 850.0], [92.8, 852.0], [92.9, 854.0], [93.0, 856.0], [93.1, 858.0], [93.2, 859.0], [93.3, 861.0], [93.4, 864.0], [93.5, 866.0], [93.6, 869.0], [93.7, 870.0], [93.8, 872.0], [93.9, 874.0], [94.0, 876.0], [94.1, 878.0], [94.2, 879.0], [94.3, 881.0], [94.4, 884.0], [94.5, 887.0], [94.6, 890.0], [94.7, 892.0], [94.8, 894.0], [94.9, 895.0], [95.0, 898.0], [95.1, 903.0], [95.2, 906.0], [95.3, 909.0], [95.4, 912.0], [95.5, 915.0], [95.6, 918.0], [95.7, 922.0], [95.8, 928.0], [95.9, 930.0], [96.0, 933.0], [96.1, 936.0], [96.2, 939.0], [96.3, 944.0], [96.4, 955.0], [96.5, 965.0], [96.6, 974.0], [96.7, 978.0], [96.8, 982.0], [96.9, 987.0], [97.0, 992.0], [97.1, 993.0], [97.2, 997.0], [97.3, 1001.0], [97.4, 1004.0], [97.5, 1007.0], [97.6, 1011.0], [97.7, 1016.0], [97.8, 1019.0], [97.9, 1027.0], [98.0, 1034.0], [98.1, 1041.0], [98.2, 1050.0], [98.3, 1053.0], [98.4, 1062.0], [98.5, 1069.0], [98.6, 1079.0], [98.7, 1090.0], [98.8, 1100.0], [98.9, 1110.0], [99.0, 1118.0], [99.1, 1125.0], [99.2, 1131.0], [99.3, 1137.0], [99.4, 1151.0], [99.5, 1164.0], [99.6, 1175.0], [99.7, 1201.0], [99.8, 1227.0], [99.9, 1278.0], [100.0, 1575.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 2110.0, "series": [{"data": [[0.0, 9.0], [600.0, 2110.0], [700.0, 1899.0], [200.0, 115.0], [800.0, 692.0], [900.0, 203.0], [1000.0, 140.0], [1100.0, 83.0], [300.0, 240.0], [1200.0, 19.0], [1300.0, 3.0], [1400.0, 4.0], [1500.0, 2.0], [100.0, 144.0], [400.0, 1463.0], [500.0, 2052.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1500.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7189.0, "series": [{"data": [[0.0, 1987.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 7189.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 2.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 42.7421643997635, "minX": 1.79683746E12, "maxY": 50.0, "series": [{"data": [[1.79683746E12, 42.7421643997635], [1.79683758E12, 49.561246418338115], [1.79683752E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683758E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 191.07142857142856, "minX": 1.0, "maxY": 1312.0, "series": [{"data": [[2.0, 1213.0], [3.0, 1216.0], [4.0, 1220.0], [5.0, 1217.0], [6.0, 1225.0], [7.0, 1232.0], [8.0, 986.5], [9.0, 543.3333333333333], [10.0, 964.5714285714286], [11.0, 269.8571428571429], [12.0, 191.07142857142856], [13.0, 400.16666666666663], [14.0, 420.00000000000006], [15.0, 212.4444444444444], [16.0, 243.8235294117647], [17.0, 208.1764705882353], [18.0, 235.95], [19.0, 474.75], [20.0, 585.7272727272727], [21.0, 339.44], [22.0, 231.54545454545456], [23.0, 202.37037037037032], [24.0, 217.4545454545454], [25.0, 368.0], [26.0, 636.6666666666666], [27.0, 617.1249999999999], [28.0, 436.125], [29.0, 291.38095238095235], [30.0, 288.04545454545456], [31.0, 284.03846153846143], [32.0, 356.92307692307696], [33.0, 483.66666666666674], [34.0, 577.4999999999999], [35.0, 480.04166666666663], [36.0, 370.3157894736842], [37.0, 410.94117647058823], [38.0, 456.11764705882354], [39.0, 519.5384615384615], [40.0, 559.7499999999999], [41.0, 565.4], [42.0, 480.14285714285717], [43.0, 469.4], [44.0, 422.2083333333333], [45.0, 398.7391304347826], [46.0, 490.6153846153847], [47.0, 555.0526315789474], [48.0, 573.3636363636364], [49.0, 526.8235294117648], [50.0, 646.807515608433], [1.0, 1312.0]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.52930921769438, 628.8747003704482]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 5016.633333333333, "minX": 1.79683746E12, "maxY": 21659.6, "series": [{"data": [[1.79683746E12, 7800.933333333333], [1.79683758E12, 12879.533333333333], [1.79683752E12, 21659.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683746E12, 5016.633333333333], [1.79683758E12, 8282.933333333332], [1.79683752E12, 13928.5]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683758E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 526.6114725014789, "minX": 1.79683746E12, "maxY": 673.6421919770783, "series": [{"data": [[1.79683746E12, 526.6114725014789], [1.79683758E12, 673.6421919770783], [1.79683752E12, 639.0847710330148]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683758E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 526.5730337078647, "minX": 1.79683746E12, "maxY": 673.6325214899697, "series": [{"data": [[1.79683746E12, 526.5730337078647], [1.79683758E12, 673.6325214899697], [1.79683752E12, 639.0707135250282]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683758E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79683746E12, "maxY": 9.206978119455947, "series": [{"data": [[1.79683746E12, 9.206978119455947], [1.79683758E12, 0.0], [1.79683752E12, 5.297337593184233]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683758E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 61.0, "minX": 1.79683746E12, "maxY": 1575.0, "series": [{"data": [[1.79683746E12, 1557.0], [1.79683758E12, 1312.0], [1.79683752E12, 1575.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683746E12, 777.0], [1.79683758E12, 880.7000000000003], [1.79683752E12, 810.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683746E12, 858.0], [1.79683758E12, 1164.0], [1.79683752E12, 1013.04]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683746E12, 808.3999999999999], [1.79683758E12, 1034.35], [1.79683752E12, 881.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683746E12, 61.0], [1.79683758E12, 339.0], [1.79683752E12, 349.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683746E12, 540.0], [1.79683758E12, 658.5], [1.79683752E12, 638.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683758E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 139.0, "minX": 3.0, "maxY": 1216.0, "series": [{"data": [[3.0, 1216.0], [17.0, 139.0], [38.0, 1026.0], [43.0, 880.0], [48.0, 861.5], [49.0, 1021.0], [51.0, 951.0], [54.0, 905.5], [55.0, 1051.0], [57.0, 893.0], [58.0, 763.5], [60.0, 741.0], [61.0, 847.0], [62.0, 675.5], [66.0, 630.0], [65.0, 769.0], [67.0, 915.0], [64.0, 749.5], [69.0, 710.0], [71.0, 700.0], [70.0, 687.0], [68.0, 767.5], [74.0, 653.0], [75.0, 672.0], [72.0, 681.0], [73.0, 605.0], [78.0, 548.0], [76.0, 619.0], [77.0, 748.0], [79.0, 682.0], [81.0, 621.5], [80.0, 687.5], [82.0, 575.5], [83.0, 562.0], [85.0, 436.5], [84.0, 559.5], [86.0, 580.0], [87.0, 597.0], [90.0, 526.5], [89.0, 666.0], [88.0, 659.5], [94.0, 517.5], [95.0, 554.0], [93.0, 635.0], [97.0, 438.5], [98.0, 490.5], [99.0, 482.0], [100.0, 473.5], [102.0, 507.0], [107.0, 478.0], [109.0, 506.0], [112.0, 469.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 112.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 139.0, "minX": 3.0, "maxY": 1216.0, "series": [{"data": [[3.0, 1216.0], [17.0, 139.0], [38.0, 1026.0], [43.0, 880.0], [48.0, 861.5], [49.0, 1021.0], [51.0, 951.0], [54.0, 905.5], [55.0, 1051.0], [57.0, 893.0], [58.0, 763.5], [60.0, 741.0], [61.0, 847.0], [62.0, 675.5], [66.0, 630.0], [65.0, 769.0], [67.0, 915.0], [64.0, 749.5], [69.0, 710.0], [71.0, 700.0], [70.0, 687.0], [68.0, 767.5], [74.0, 653.0], [75.0, 672.0], [72.0, 681.0], [73.0, 605.0], [78.0, 548.0], [76.0, 619.0], [77.0, 747.5], [79.0, 682.0], [81.0, 621.5], [80.0, 687.5], [82.0, 575.5], [83.0, 561.5], [85.0, 436.5], [84.0, 559.5], [86.0, 580.0], [87.0, 597.0], [90.0, 526.5], [89.0, 666.0], [88.0, 659.5], [94.0, 517.5], [95.0, 554.0], [93.0, 635.0], [97.0, 438.5], [98.0, 490.5], [99.0, 481.5], [100.0, 473.5], [102.0, 507.0], [107.0, 478.0], [109.0, 506.0], [112.0, 469.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 112.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 29.016666666666666, "minX": 1.79683746E12, "maxY": 78.25, "series": [{"data": [[1.79683746E12, 29.016666666666666], [1.79683758E12, 45.7], [1.79683752E12, 78.25]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683758E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 28.183333333333334, "minX": 1.79683746E12, "maxY": 78.25, "series": [{"data": [[1.79683746E12, 28.183333333333334], [1.79683758E12, 46.53333333333333], [1.79683752E12, 78.25]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683758E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 28.183333333333334, "minX": 1.79683746E12, "maxY": 78.25, "series": [{"data": [[1.79683746E12, 28.183333333333334], [1.79683758E12, 46.53333333333333], [1.79683752E12, 78.25]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683758E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 28.183333333333334, "minX": 1.79683746E12, "maxY": 78.25, "series": [{"data": [[1.79683746E12, 28.183333333333334], [1.79683758E12, 46.53333333333333], [1.79683752E12, 78.25]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683758E12, "title": "Total Transactions Per Second"}},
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

