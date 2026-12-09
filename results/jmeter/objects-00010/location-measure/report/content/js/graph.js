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
        data: {"result": {"minY": 33.0, "minX": 0.0, "maxY": 3764.0, "series": [{"data": [[0.0, 33.0], [0.1, 61.0], [0.2, 80.0], [0.3, 105.0], [0.4, 114.0], [0.5, 127.0], [0.6, 143.0], [0.7, 149.0], [0.8, 160.0], [0.9, 166.0], [1.0, 172.0], [1.1, 178.0], [1.2, 183.0], [1.3, 193.0], [1.4, 197.0], [1.5, 206.0], [1.6, 216.0], [1.7, 224.0], [1.8, 232.0], [1.9, 241.0], [2.0, 249.0], [2.1, 259.0], [2.2, 265.0], [2.3, 285.0], [2.4, 298.0], [2.5, 314.0], [2.6, 319.0], [2.7, 327.0], [2.8, 330.0], [2.9, 339.0], [3.0, 348.0], [3.1, 359.0], [3.2, 364.0], [3.3, 377.0], [3.4, 383.0], [3.5, 396.0], [3.6, 402.0], [3.7, 406.0], [3.8, 411.0], [3.9, 415.0], [4.0, 418.0], [4.1, 420.0], [4.2, 423.0], [4.3, 425.0], [4.4, 426.0], [4.5, 427.0], [4.6, 430.0], [4.7, 433.0], [4.8, 435.0], [4.9, 436.0], [5.0, 438.0], [5.1, 439.0], [5.2, 441.0], [5.3, 442.0], [5.4, 443.0], [5.5, 444.0], [5.6, 445.0], [5.7, 446.0], [5.8, 447.0], [5.9, 449.0], [6.0, 451.0], [6.1, 452.0], [6.2, 453.0], [6.3, 453.0], [6.4, 455.0], [6.5, 456.0], [6.6, 457.0], [6.7, 458.0], [6.8, 458.0], [6.9, 459.0], [7.0, 459.0], [7.1, 460.0], [7.2, 460.0], [7.3, 461.0], [7.4, 462.0], [7.5, 463.0], [7.6, 464.0], [7.7, 464.0], [7.8, 465.0], [7.9, 466.0], [8.0, 467.0], [8.1, 468.0], [8.2, 468.0], [8.3, 469.0], [8.4, 469.0], [8.5, 470.0], [8.6, 471.0], [8.7, 472.0], [8.8, 472.0], [8.9, 472.0], [9.0, 473.0], [9.1, 474.0], [9.2, 474.0], [9.3, 475.0], [9.4, 476.0], [9.5, 476.0], [9.6, 477.0], [9.7, 478.0], [9.8, 478.0], [9.9, 479.0], [10.0, 479.0], [10.1, 480.0], [10.2, 481.0], [10.3, 482.0], [10.4, 482.0], [10.5, 483.0], [10.6, 483.0], [10.7, 484.0], [10.8, 485.0], [10.9, 485.0], [11.0, 486.0], [11.1, 487.0], [11.2, 488.0], [11.3, 488.0], [11.4, 489.0], [11.5, 489.0], [11.6, 490.0], [11.7, 490.0], [11.8, 490.0], [11.9, 491.0], [12.0, 491.0], [12.1, 492.0], [12.2, 492.0], [12.3, 493.0], [12.4, 493.0], [12.5, 494.0], [12.6, 495.0], [12.7, 495.0], [12.8, 495.0], [12.9, 496.0], [13.0, 497.0], [13.1, 497.0], [13.2, 498.0], [13.3, 498.0], [13.4, 498.0], [13.5, 499.0], [13.6, 499.0], [13.7, 499.0], [13.8, 500.0], [13.9, 500.0], [14.0, 501.0], [14.1, 501.0], [14.2, 502.0], [14.3, 503.0], [14.4, 503.0], [14.5, 504.0], [14.6, 504.0], [14.7, 504.0], [14.8, 505.0], [14.9, 505.0], [15.0, 506.0], [15.1, 507.0], [15.2, 507.0], [15.3, 508.0], [15.4, 508.0], [15.5, 509.0], [15.6, 510.0], [15.7, 510.0], [15.8, 511.0], [15.9, 511.0], [16.0, 512.0], [16.1, 512.0], [16.2, 513.0], [16.3, 513.0], [16.4, 514.0], [16.5, 515.0], [16.6, 516.0], [16.7, 517.0], [16.8, 517.0], [16.9, 518.0], [17.0, 518.0], [17.1, 519.0], [17.2, 520.0], [17.3, 520.0], [17.4, 521.0], [17.5, 522.0], [17.6, 523.0], [17.7, 524.0], [17.8, 524.0], [17.9, 525.0], [18.0, 525.0], [18.1, 526.0], [18.2, 527.0], [18.3, 528.0], [18.4, 529.0], [18.5, 531.0], [18.6, 531.0], [18.7, 532.0], [18.8, 533.0], [18.9, 533.0], [19.0, 534.0], [19.1, 535.0], [19.2, 536.0], [19.3, 537.0], [19.4, 538.0], [19.5, 538.0], [19.6, 539.0], [19.7, 539.0], [19.8, 540.0], [19.9, 541.0], [20.0, 542.0], [20.1, 543.0], [20.2, 544.0], [20.3, 545.0], [20.4, 545.0], [20.5, 546.0], [20.6, 546.0], [20.7, 547.0], [20.8, 547.0], [20.9, 548.0], [21.0, 549.0], [21.1, 549.0], [21.2, 550.0], [21.3, 550.0], [21.4, 551.0], [21.5, 552.0], [21.6, 553.0], [21.7, 555.0], [21.8, 556.0], [21.9, 556.0], [22.0, 557.0], [22.1, 558.0], [22.2, 558.0], [22.3, 559.0], [22.4, 559.0], [22.5, 560.0], [22.6, 561.0], [22.7, 561.0], [22.8, 562.0], [22.9, 563.0], [23.0, 563.0], [23.1, 564.0], [23.2, 564.0], [23.3, 565.0], [23.4, 565.0], [23.5, 566.0], [23.6, 566.0], [23.7, 567.0], [23.8, 567.0], [23.9, 568.0], [24.0, 568.0], [24.1, 569.0], [24.2, 569.0], [24.3, 570.0], [24.4, 570.0], [24.5, 571.0], [24.6, 572.0], [24.7, 573.0], [24.8, 573.0], [24.9, 573.0], [25.0, 574.0], [25.1, 574.0], [25.2, 575.0], [25.3, 575.0], [25.4, 576.0], [25.5, 577.0], [25.6, 577.0], [25.7, 577.0], [25.8, 578.0], [25.9, 579.0], [26.0, 579.0], [26.1, 580.0], [26.2, 580.0], [26.3, 581.0], [26.4, 581.0], [26.5, 582.0], [26.6, 582.0], [26.7, 583.0], [26.8, 584.0], [26.9, 585.0], [27.0, 586.0], [27.1, 586.0], [27.2, 587.0], [27.3, 588.0], [27.4, 589.0], [27.5, 589.0], [27.6, 590.0], [27.7, 590.0], [27.8, 591.0], [27.9, 591.0], [28.0, 593.0], [28.1, 593.0], [28.2, 594.0], [28.3, 594.0], [28.4, 594.0], [28.5, 595.0], [28.6, 596.0], [28.7, 596.0], [28.8, 597.0], [28.9, 597.0], [29.0, 598.0], [29.1, 598.0], [29.2, 599.0], [29.3, 599.0], [29.4, 600.0], [29.5, 600.0], [29.6, 601.0], [29.7, 602.0], [29.8, 602.0], [29.9, 602.0], [30.0, 603.0], [30.1, 603.0], [30.2, 604.0], [30.3, 604.0], [30.4, 605.0], [30.5, 605.0], [30.6, 605.0], [30.7, 606.0], [30.8, 606.0], [30.9, 607.0], [31.0, 607.0], [31.1, 607.0], [31.2, 608.0], [31.3, 608.0], [31.4, 609.0], [31.5, 610.0], [31.6, 610.0], [31.7, 610.0], [31.8, 611.0], [31.9, 612.0], [32.0, 612.0], [32.1, 613.0], [32.2, 614.0], [32.3, 614.0], [32.4, 614.0], [32.5, 615.0], [32.6, 615.0], [32.7, 616.0], [32.8, 616.0], [32.9, 617.0], [33.0, 617.0], [33.1, 618.0], [33.2, 619.0], [33.3, 619.0], [33.4, 620.0], [33.5, 620.0], [33.6, 621.0], [33.7, 622.0], [33.8, 622.0], [33.9, 623.0], [34.0, 623.0], [34.1, 624.0], [34.2, 624.0], [34.3, 625.0], [34.4, 625.0], [34.5, 625.0], [34.6, 626.0], [34.7, 627.0], [34.8, 627.0], [34.9, 627.0], [35.0, 628.0], [35.1, 628.0], [35.2, 628.0], [35.3, 629.0], [35.4, 629.0], [35.5, 630.0], [35.6, 630.0], [35.7, 630.0], [35.8, 631.0], [35.9, 631.0], [36.0, 632.0], [36.1, 632.0], [36.2, 633.0], [36.3, 633.0], [36.4, 634.0], [36.5, 634.0], [36.6, 634.0], [36.7, 635.0], [36.8, 635.0], [36.9, 636.0], [37.0, 636.0], [37.1, 637.0], [37.2, 637.0], [37.3, 637.0], [37.4, 638.0], [37.5, 638.0], [37.6, 639.0], [37.7, 639.0], [37.8, 640.0], [37.9, 640.0], [38.0, 640.0], [38.1, 641.0], [38.2, 641.0], [38.3, 641.0], [38.4, 642.0], [38.5, 642.0], [38.6, 642.0], [38.7, 643.0], [38.8, 643.0], [38.9, 644.0], [39.0, 644.0], [39.1, 644.0], [39.2, 645.0], [39.3, 645.0], [39.4, 645.0], [39.5, 646.0], [39.6, 646.0], [39.7, 647.0], [39.8, 648.0], [39.9, 648.0], [40.0, 648.0], [40.1, 649.0], [40.2, 649.0], [40.3, 649.0], [40.4, 650.0], [40.5, 650.0], [40.6, 651.0], [40.7, 651.0], [40.8, 652.0], [40.9, 652.0], [41.0, 652.0], [41.1, 653.0], [41.2, 653.0], [41.3, 654.0], [41.4, 654.0], [41.5, 654.0], [41.6, 655.0], [41.7, 655.0], [41.8, 656.0], [41.9, 656.0], [42.0, 656.0], [42.1, 657.0], [42.2, 657.0], [42.3, 657.0], [42.4, 658.0], [42.5, 658.0], [42.6, 658.0], [42.7, 659.0], [42.8, 659.0], [42.9, 660.0], [43.0, 660.0], [43.1, 660.0], [43.2, 661.0], [43.3, 662.0], [43.4, 662.0], [43.5, 663.0], [43.6, 663.0], [43.7, 663.0], [43.8, 664.0], [43.9, 664.0], [44.0, 665.0], [44.1, 665.0], [44.2, 666.0], [44.3, 666.0], [44.4, 667.0], [44.5, 667.0], [44.6, 667.0], [44.7, 668.0], [44.8, 668.0], [44.9, 669.0], [45.0, 669.0], [45.1, 669.0], [45.2, 669.0], [45.3, 670.0], [45.4, 670.0], [45.5, 670.0], [45.6, 671.0], [45.7, 671.0], [45.8, 671.0], [45.9, 672.0], [46.0, 672.0], [46.1, 672.0], [46.2, 672.0], [46.3, 673.0], [46.4, 673.0], [46.5, 673.0], [46.6, 673.0], [46.7, 674.0], [46.8, 674.0], [46.9, 674.0], [47.0, 675.0], [47.1, 675.0], [47.2, 675.0], [47.3, 675.0], [47.4, 676.0], [47.5, 676.0], [47.6, 676.0], [47.7, 676.0], [47.8, 677.0], [47.9, 677.0], [48.0, 678.0], [48.1, 678.0], [48.2, 678.0], [48.3, 678.0], [48.4, 679.0], [48.5, 679.0], [48.6, 679.0], [48.7, 679.0], [48.8, 680.0], [48.9, 680.0], [49.0, 680.0], [49.1, 680.0], [49.2, 681.0], [49.3, 681.0], [49.4, 682.0], [49.5, 682.0], [49.6, 682.0], [49.7, 682.0], [49.8, 682.0], [49.9, 683.0], [50.0, 683.0], [50.1, 683.0], [50.2, 683.0], [50.3, 684.0], [50.4, 684.0], [50.5, 684.0], [50.6, 685.0], [50.7, 685.0], [50.8, 685.0], [50.9, 686.0], [51.0, 686.0], [51.1, 686.0], [51.2, 686.0], [51.3, 687.0], [51.4, 687.0], [51.5, 687.0], [51.6, 688.0], [51.7, 688.0], [51.8, 688.0], [51.9, 688.0], [52.0, 688.0], [52.1, 688.0], [52.2, 689.0], [52.3, 689.0], [52.4, 689.0], [52.5, 689.0], [52.6, 690.0], [52.7, 690.0], [52.8, 690.0], [52.9, 690.0], [53.0, 691.0], [53.1, 691.0], [53.2, 691.0], [53.3, 691.0], [53.4, 692.0], [53.5, 692.0], [53.6, 692.0], [53.7, 692.0], [53.8, 693.0], [53.9, 693.0], [54.0, 693.0], [54.1, 693.0], [54.2, 693.0], [54.3, 694.0], [54.4, 694.0], [54.5, 694.0], [54.6, 694.0], [54.7, 695.0], [54.8, 695.0], [54.9, 695.0], [55.0, 695.0], [55.1, 696.0], [55.2, 696.0], [55.3, 696.0], [55.4, 696.0], [55.5, 697.0], [55.6, 697.0], [55.7, 697.0], [55.8, 697.0], [55.9, 698.0], [56.0, 698.0], [56.1, 698.0], [56.2, 699.0], [56.3, 699.0], [56.4, 699.0], [56.5, 699.0], [56.6, 699.0], [56.7, 700.0], [56.8, 700.0], [56.9, 700.0], [57.0, 701.0], [57.1, 701.0], [57.2, 701.0], [57.3, 702.0], [57.4, 702.0], [57.5, 702.0], [57.6, 702.0], [57.7, 703.0], [57.8, 703.0], [57.9, 703.0], [58.0, 703.0], [58.1, 704.0], [58.2, 704.0], [58.3, 705.0], [58.4, 705.0], [58.5, 705.0], [58.6, 705.0], [58.7, 706.0], [58.8, 706.0], [58.9, 706.0], [59.0, 707.0], [59.1, 707.0], [59.2, 707.0], [59.3, 708.0], [59.4, 708.0], [59.5, 708.0], [59.6, 709.0], [59.7, 709.0], [59.8, 709.0], [59.9, 710.0], [60.0, 710.0], [60.1, 710.0], [60.2, 711.0], [60.3, 711.0], [60.4, 711.0], [60.5, 712.0], [60.6, 712.0], [60.7, 712.0], [60.8, 712.0], [60.9, 713.0], [61.0, 713.0], [61.1, 713.0], [61.2, 714.0], [61.3, 714.0], [61.4, 714.0], [61.5, 715.0], [61.6, 715.0], [61.7, 715.0], [61.8, 716.0], [61.9, 716.0], [62.0, 716.0], [62.1, 717.0], [62.2, 717.0], [62.3, 717.0], [62.4, 717.0], [62.5, 718.0], [62.6, 718.0], [62.7, 718.0], [62.8, 719.0], [62.9, 719.0], [63.0, 719.0], [63.1, 720.0], [63.2, 720.0], [63.3, 720.0], [63.4, 721.0], [63.5, 721.0], [63.6, 721.0], [63.7, 721.0], [63.8, 721.0], [63.9, 722.0], [64.0, 722.0], [64.1, 722.0], [64.2, 723.0], [64.3, 723.0], [64.4, 724.0], [64.5, 724.0], [64.6, 724.0], [64.7, 725.0], [64.8, 725.0], [64.9, 725.0], [65.0, 726.0], [65.1, 726.0], [65.2, 727.0], [65.3, 727.0], [65.4, 727.0], [65.5, 728.0], [65.6, 728.0], [65.7, 728.0], [65.8, 729.0], [65.9, 729.0], [66.0, 729.0], [66.1, 730.0], [66.2, 730.0], [66.3, 730.0], [66.4, 731.0], [66.5, 731.0], [66.6, 731.0], [66.7, 732.0], [66.8, 732.0], [66.9, 732.0], [67.0, 733.0], [67.1, 733.0], [67.2, 733.0], [67.3, 734.0], [67.4, 734.0], [67.5, 734.0], [67.6, 734.0], [67.7, 734.0], [67.8, 735.0], [67.9, 735.0], [68.0, 735.0], [68.1, 736.0], [68.2, 736.0], [68.3, 736.0], [68.4, 737.0], [68.5, 737.0], [68.6, 737.0], [68.7, 738.0], [68.8, 738.0], [68.9, 738.0], [69.0, 739.0], [69.1, 739.0], [69.2, 739.0], [69.3, 740.0], [69.4, 740.0], [69.5, 740.0], [69.6, 741.0], [69.7, 741.0], [69.8, 741.0], [69.9, 742.0], [70.0, 742.0], [70.1, 743.0], [70.2, 743.0], [70.3, 743.0], [70.4, 744.0], [70.5, 744.0], [70.6, 744.0], [70.7, 745.0], [70.8, 745.0], [70.9, 745.0], [71.0, 745.0], [71.1, 746.0], [71.2, 746.0], [71.3, 746.0], [71.4, 747.0], [71.5, 747.0], [71.6, 747.0], [71.7, 748.0], [71.8, 748.0], [71.9, 748.0], [72.0, 749.0], [72.1, 749.0], [72.2, 749.0], [72.3, 749.0], [72.4, 750.0], [72.5, 750.0], [72.6, 750.0], [72.7, 751.0], [72.8, 751.0], [72.9, 751.0], [73.0, 752.0], [73.1, 752.0], [73.2, 752.0], [73.3, 753.0], [73.4, 753.0], [73.5, 753.0], [73.6, 754.0], [73.7, 754.0], [73.8, 754.0], [73.9, 754.0], [74.0, 755.0], [74.1, 755.0], [74.2, 755.0], [74.3, 755.0], [74.4, 756.0], [74.5, 756.0], [74.6, 757.0], [74.7, 757.0], [74.8, 758.0], [74.9, 758.0], [75.0, 758.0], [75.1, 759.0], [75.2, 759.0], [75.3, 759.0], [75.4, 759.0], [75.5, 760.0], [75.6, 760.0], [75.7, 760.0], [75.8, 760.0], [75.9, 761.0], [76.0, 761.0], [76.1, 761.0], [76.2, 762.0], [76.3, 762.0], [76.4, 763.0], [76.5, 763.0], [76.6, 764.0], [76.7, 764.0], [76.8, 764.0], [76.9, 765.0], [77.0, 765.0], [77.1, 766.0], [77.2, 766.0], [77.3, 766.0], [77.4, 766.0], [77.5, 767.0], [77.6, 767.0], [77.7, 768.0], [77.8, 768.0], [77.9, 769.0], [78.0, 769.0], [78.1, 769.0], [78.2, 770.0], [78.3, 770.0], [78.4, 770.0], [78.5, 771.0], [78.6, 771.0], [78.7, 772.0], [78.8, 772.0], [78.9, 773.0], [79.0, 773.0], [79.1, 773.0], [79.2, 774.0], [79.3, 774.0], [79.4, 775.0], [79.5, 775.0], [79.6, 775.0], [79.7, 776.0], [79.8, 776.0], [79.9, 777.0], [80.0, 777.0], [80.1, 777.0], [80.2, 778.0], [80.3, 778.0], [80.4, 778.0], [80.5, 779.0], [80.6, 779.0], [80.7, 779.0], [80.8, 780.0], [80.9, 780.0], [81.0, 780.0], [81.1, 781.0], [81.2, 781.0], [81.3, 782.0], [81.4, 782.0], [81.5, 782.0], [81.6, 783.0], [81.7, 783.0], [81.8, 783.0], [81.9, 784.0], [82.0, 784.0], [82.1, 784.0], [82.2, 785.0], [82.3, 785.0], [82.4, 786.0], [82.5, 786.0], [82.6, 786.0], [82.7, 787.0], [82.8, 787.0], [82.9, 788.0], [83.0, 788.0], [83.1, 789.0], [83.2, 789.0], [83.3, 789.0], [83.4, 790.0], [83.5, 790.0], [83.6, 791.0], [83.7, 791.0], [83.8, 792.0], [83.9, 792.0], [84.0, 792.0], [84.1, 792.0], [84.2, 793.0], [84.3, 793.0], [84.4, 793.0], [84.5, 794.0], [84.6, 794.0], [84.7, 794.0], [84.8, 795.0], [84.9, 795.0], [85.0, 796.0], [85.1, 796.0], [85.2, 796.0], [85.3, 797.0], [85.4, 797.0], [85.5, 797.0], [85.6, 798.0], [85.7, 798.0], [85.8, 798.0], [85.9, 798.0], [86.0, 799.0], [86.1, 799.0], [86.2, 800.0], [86.3, 800.0], [86.4, 800.0], [86.5, 801.0], [86.6, 801.0], [86.7, 801.0], [86.8, 802.0], [86.9, 803.0], [87.0, 803.0], [87.1, 804.0], [87.2, 805.0], [87.3, 805.0], [87.4, 805.0], [87.5, 806.0], [87.6, 806.0], [87.7, 806.0], [87.8, 807.0], [87.9, 807.0], [88.0, 808.0], [88.1, 808.0], [88.2, 809.0], [88.3, 809.0], [88.4, 809.0], [88.5, 810.0], [88.6, 811.0], [88.7, 811.0], [88.8, 811.0], [88.9, 812.0], [89.0, 812.0], [89.1, 813.0], [89.2, 813.0], [89.3, 814.0], [89.4, 814.0], [89.5, 815.0], [89.6, 815.0], [89.7, 816.0], [89.8, 816.0], [89.9, 817.0], [90.0, 817.0], [90.1, 818.0], [90.2, 818.0], [90.3, 818.0], [90.4, 819.0], [90.5, 819.0], [90.6, 819.0], [90.7, 820.0], [90.8, 821.0], [90.9, 822.0], [91.0, 822.0], [91.1, 823.0], [91.2, 824.0], [91.3, 824.0], [91.4, 825.0], [91.5, 826.0], [91.6, 826.0], [91.7, 827.0], [91.8, 828.0], [91.9, 829.0], [92.0, 831.0], [92.1, 831.0], [92.2, 832.0], [92.3, 834.0], [92.4, 834.0], [92.5, 835.0], [92.6, 836.0], [92.7, 837.0], [92.8, 838.0], [92.9, 839.0], [93.0, 839.0], [93.1, 841.0], [93.2, 842.0], [93.3, 843.0], [93.4, 845.0], [93.5, 847.0], [93.6, 849.0], [93.7, 854.0], [93.8, 856.0], [93.9, 858.0], [94.0, 859.0], [94.1, 861.0], [94.2, 861.0], [94.3, 862.0], [94.4, 867.0], [94.5, 870.0], [94.6, 873.0], [94.7, 880.0], [94.8, 883.0], [94.9, 886.0], [95.0, 890.0], [95.1, 894.0], [95.2, 895.0], [95.3, 898.0], [95.4, 901.0], [95.5, 903.0], [95.6, 905.0], [95.7, 908.0], [95.8, 911.0], [95.9, 914.0], [96.0, 919.0], [96.1, 923.0], [96.2, 928.0], [96.3, 932.0], [96.4, 936.0], [96.5, 938.0], [96.6, 942.0], [96.7, 944.0], [96.8, 947.0], [96.9, 953.0], [97.0, 955.0], [97.1, 957.0], [97.2, 960.0], [97.3, 966.0], [97.4, 968.0], [97.5, 975.0], [97.6, 983.0], [97.7, 1001.0], [97.8, 1024.0], [97.9, 1047.0], [98.0, 1065.0], [98.1, 1080.0], [98.2, 1117.0], [98.3, 1199.0], [98.4, 1261.0], [98.5, 1305.0], [98.6, 1314.0], [98.7, 1351.0], [98.8, 1450.0], [98.9, 1555.0], [99.0, 1838.0], [99.1, 2016.0], [99.2, 2357.0], [99.3, 2524.0], [99.4, 2754.0], [99.5, 2977.0], [99.6, 3207.0], [99.7, 3373.0], [99.8, 3433.0], [99.9, 3635.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2479.0, "series": [{"data": [[0.0, 21.0], [600.0, 2294.0], [700.0, 2479.0], [800.0, 773.0], [900.0, 197.0], [1000.0, 41.0], [1100.0, 12.0], [1200.0, 13.0], [1300.0, 25.0], [1400.0, 6.0], [1500.0, 6.0], [100.0, 99.0], [1600.0, 2.0], [1700.0, 3.0], [1800.0, 9.0], [1900.0, 2.0], [2000.0, 1.0], [2100.0, 2.0], [2300.0, 7.0], [2200.0, 1.0], [2400.0, 6.0], [2500.0, 4.0], [2600.0, 4.0], [2700.0, 2.0], [2800.0, 2.0], [2900.0, 6.0], [3000.0, 3.0], [3100.0, 4.0], [200.0, 84.0], [3200.0, 6.0], [3300.0, 8.0], [3400.0, 6.0], [3500.0, 3.0], [3600.0, 7.0], [3700.0, 4.0], [300.0, 97.0], [400.0, 856.0], [500.0, 1313.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3700.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 98.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7136.0, "series": [{"data": [[0.0, 1174.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 7136.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 98.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 44.20987038883354, "minX": 1.79683362E12, "maxY": 50.0, "series": [{"data": [[1.79683362E12, 44.20987038883354], [1.79683368E12, 50.0], [1.79683374E12, 49.502641202763115]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683374E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 108.21052631578948, "minX": 1.0, "maxY": 859.0, "series": [{"data": [[2.0, 831.0], [4.0, 843.5], [5.0, 859.0], [6.0, 817.0], [7.0, 828.0], [8.0, 834.0], [9.0, 760.5], [10.0, 659.0], [11.0, 108.21052631578948], [12.0, 259.0], [13.0, 289.6], [14.0, 227.25], [15.0, 185.59090909090907], [16.0, 220.42857142857144], [17.0, 259.1333333333333], [18.0, 269.8], [19.0, 408.8888888888889], [20.0, 279.05000000000007], [21.0, 210.47826086956525], [22.0, 213.22727272727272], [23.0, 283.8333333333333], [24.0, 395.57142857142856], [25.0, 655.0], [26.0, 533.9999999999999], [27.0, 538.6249999999999], [28.0, 375.68750000000006], [29.0, 316.9599999999999], [30.0, 316.235294117647], [31.0, 376.7], [32.0, 516.625], [33.0, 593.0714285714287], [34.0, 573.8749999999998], [35.0, 420.7058823529411], [36.0, 473.1666666666667], [37.0, 400.0454545454545], [38.0, 375.06250000000006], [39.0, 474.8888888888889], [40.0, 535.7727272727273], [41.0, 488.7368421052631], [42.0, 449.1], [43.0, 462.59999999999997], [44.0, 533.2307692307693], [45.0, 623.1666666666666], [46.0, 750.8823529411765], [47.0, 723.4705882352941], [48.0, 617.6315789473684], [49.0, 536.0476190476192], [50.0, 707.2689637438946], [1.0, 833.0]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.4730019029495, 685.3215984776434]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 5951.133333333333, "minX": 1.79683362E12, "maxY": 18188.183333333334, "series": [{"data": [[1.79683362E12, 9257.8], [1.79683368E12, 18188.183333333334], [1.79683374E12, 11357.283333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683362E12, 5951.133333333333], [1.79683368E12, 11691.633333333333], [1.79683374E12, 7300.966666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683374E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 557.3474576271175, "minX": 1.79683362E12, "maxY": 760.6830753615825, "series": [{"data": [[1.79683362E12, 557.3474576271175], [1.79683368E12, 760.6830753615825], [1.79683374E12, 668.9528646891494]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683374E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 557.2941176470599, "minX": 1.79683362E12, "maxY": 760.6630296878947, "series": [{"data": [[1.79683362E12, 557.2941176470599], [1.79683368E12, 760.6630296878947], [1.79683374E12, 668.9447379114175]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683374E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79683362E12, "maxY": 8.572781655034934, "series": [{"data": [[1.79683362E12, 8.572781655034934], [1.79683368E12, 7.289012940877934], [1.79683374E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683374E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 33.0, "minX": 1.79683362E12, "maxY": 3764.0, "series": [{"data": [[1.79683362E12, 1258.0], [1.79683368E12, 3764.0], [1.79683374E12, 887.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683362E12, 750.3], [1.79683368E12, 880.0], [1.79683374E12, 781.8000000000002]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683362E12, 957.9300000000001], [1.79683368E12, 3081.8599999999988], [1.79683374E12, 842.3800000000001]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683362E12, 803.6499999999999], [1.79683368E12, 982.0], [1.79683374E12, 802.9000000000001]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683362E12, 33.0], [1.79683368E12, 397.0], [1.79683374E12, 412.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683362E12, 561.5], [1.79683368E12, 710.0], [1.79683374E12, 689.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683374E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 406.5, "minX": 4.0, "maxY": 3627.0, "series": [{"data": [[4.0, 669.0], [5.0, 837.0], [12.0, 1843.5], [14.0, 3209.0], [16.0, 1303.5], [19.0, 3627.0], [45.0, 975.0], [49.0, 903.0], [51.0, 928.0], [53.0, 740.0], [54.0, 1939.5], [55.0, 929.0], [56.0, 918.5], [61.0, 574.5], [60.0, 731.5], [63.0, 770.0], [62.0, 835.5], [64.0, 685.0], [67.0, 740.0], [65.0, 763.0], [66.0, 744.0], [69.0, 722.0], [68.0, 725.0], [71.0, 710.0], [70.0, 713.0], [74.0, 658.5], [75.0, 680.0], [73.0, 663.0], [72.0, 725.5], [78.0, 406.5], [76.0, 666.0], [77.0, 687.0], [79.0, 538.0], [83.0, 498.0], [81.0, 572.0], [80.0, 636.0], [82.0, 629.5], [87.0, 504.0], [85.0, 546.5], [86.0, 588.0], [84.0, 677.5], [89.0, 693.0], [90.0, 577.0], [92.0, 561.0], [95.0, 533.0], [93.0, 520.0], [98.0, 479.0], [103.0, 498.0], [107.0, 475.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 107.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 406.5, "minX": 4.0, "maxY": 3627.0, "series": [{"data": [[4.0, 658.0], [5.0, 837.0], [12.0, 1843.5], [14.0, 3209.0], [16.0, 1303.0], [19.0, 3627.0], [45.0, 975.0], [49.0, 903.0], [51.0, 928.0], [53.0, 740.0], [54.0, 1939.5], [55.0, 929.0], [56.0, 918.5], [61.0, 574.5], [60.0, 731.0], [63.0, 770.0], [62.0, 835.5], [64.0, 685.0], [67.0, 740.0], [65.0, 763.0], [66.0, 744.0], [69.0, 722.0], [68.0, 725.0], [71.0, 710.0], [70.0, 713.0], [74.0, 658.5], [75.0, 680.0], [73.0, 663.0], [72.0, 725.5], [78.0, 406.5], [76.0, 666.0], [77.0, 687.0], [79.0, 538.0], [83.0, 498.0], [81.0, 572.0], [80.0, 635.5], [82.0, 629.5], [87.0, 504.0], [85.0, 546.5], [86.0, 588.0], [84.0, 677.5], [89.0, 693.0], [90.0, 577.0], [92.0, 561.0], [95.0, 533.0], [93.0, 520.0], [98.0, 479.0], [103.0, 498.0], [107.0, 475.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 107.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 34.266666666666666, "minX": 1.79683362E12, "maxY": 65.68333333333334, "series": [{"data": [[1.79683362E12, 34.266666666666666], [1.79683368E12, 65.68333333333334], [1.79683374E12, 40.18333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683374E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 33.43333333333333, "minX": 1.79683362E12, "maxY": 65.68333333333334, "series": [{"data": [[1.79683362E12, 33.43333333333333], [1.79683368E12, 65.68333333333334], [1.79683374E12, 41.016666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683374E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 33.43333333333333, "minX": 1.79683362E12, "maxY": 65.68333333333334, "series": [{"data": [[1.79683362E12, 33.43333333333333], [1.79683368E12, 65.68333333333334], [1.79683374E12, 41.016666666666666]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683374E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 33.43333333333333, "minX": 1.79683362E12, "maxY": 65.68333333333334, "series": [{"data": [[1.79683362E12, 33.43333333333333], [1.79683368E12, 65.68333333333334], [1.79683374E12, 41.016666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683374E12, "title": "Total Transactions Per Second"}},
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

